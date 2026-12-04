import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Contact from './Contact';

const fetchMock = vi.fn();

function fillForm() {
  fireEvent.change(screen.getByLabelText('Name *'), { target: { value: ' Test Archer ' } });
  fireEvent.change(screen.getByLabelText('Email *'), { target: { value: 'archer@example.com' } });
  fireEvent.change(screen.getByLabelText('Phone'), { target: { value: '+31 612345678' } });
  fireEvent.change(screen.getByLabelText('Organization'), { target: { value: 'Archery club' } });
  fireEvent.change(screen.getByLabelText('Event Date'), { target: { value: '2027-06-01' } });
  fireEvent.change(screen.getByLabelText('Event Type'), { target: { value: 'field' } });
  fireEvent.change(screen.getByLabelText('Message *'), { target: { value: 'Please cover our event.' } });
}

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('contact form delivery', () => {
  it('does not send invalid input or show a confirmation', () => {
    render(<Contact />);
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.queryByText('Thank You!')).not.toBeInTheDocument();
  });

  it.each([true, 'true'])('sends every field and confirms only after acceptance (%s)', async (success) => {
    let accept: (value: unknown) => void;
    fetchMock.mockReturnValue(new Promise((resolve) => { accept = resolve; }));
    render(<Contact />);
    fillForm();
    const button = screen.getByRole('button', { name: 'Send Message' });
    const form = button.closest('form')!;
    fireEvent.click(button);
    fireEvent.submit(form);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();
    expect(screen.queryByText('Thank You!')).not.toBeInTheDocument();
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe('https://formsubmit.co/ajax/info@insideoutarcherymedia.com');
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body)).toEqual({
      name: 'Test Archer', email: 'archer@example.com', phone: '+31 612345678',
      organization: 'Archery club', eventDate: '2027-06-01', eventType: 'field',
      message: 'Please cover our event.',
      _subject: 'New website enquiry — Inside Out Archery Media',
      _replyto: 'archer@example.com', _template: 'table',
    });
    await act(async () => { accept!({ ok: true, json: async () => ({ success }) }); });
    expect(screen.getByText('Thank You!')).toBeInTheDocument();
  });

  it.each([
    { ok: false, json: async () => ({ success: true }) },
    { ok: true, json: async () => ({ success: false }) },
    { ok: true, json: async () => ({ success: 'false' }) },
    { ok: true, json: async () => ({}) },
    { ok: true, json: async () => { throw new Error('Invalid JSON'); } },
  ])('preserves the message when the service does not confirm acceptance (%#)', async (response) => {
    fetchMock.mockResolvedValue(response);
    render(<Contact />);
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
    expect(await screen.findByRole('alert')).toHaveTextContent("We couldn't confirm your submission");
    expect(screen.getByLabelText('Message *')).toHaveValue('Please cover our event.');
    expect(screen.queryByText('Thank You!')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeEnabled();
  });

  it('allows retrying after a network error', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Offline'))
      .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true }) });
    render(<Contact />);
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
    await screen.findByRole('alert');
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
    expect(await screen.findByText('Thank You!')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('explains pending activation without claiming the message was sent', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: 'false',
        message: "This form needs Activation. We've sent you an email containing an 'Activate Form' link. Just click it and your form will be actived!",
      }),
    }).mockResolvedValueOnce({ ok: true, json: async () => ({ success: 'true' }) });
    render(<Contact />);
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('This contact form is awaiting activation. Your message has not been sent.');
    expect(alert.querySelector('a')).toHaveAttribute('href', 'mailto:info@insideoutarcherymedia.com');
    expect(screen.queryByText('Thank You!')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Message *')).toHaveValue('Please cover our event.');
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
    expect(await screen.findByText('Thank You!')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('times out a stalled request without losing the message', async () => {
    vi.useFakeTimers();
    fetchMock.mockImplementation((_url, { signal }) => new Promise((_resolve, reject) => {
      signal.addEventListener('abort', () => reject(new Error('Aborted')));
    }));
    render(<Contact />);
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
    await act(async () => { await vi.advanceTimersByTimeAsync(20000); });
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByLabelText('Message *')).toHaveValue('Please cover our event.');
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeEnabled();
  });

  it('blocks submissions with a filled spam trap', () => {
    const { container } = render(<Contact />);
    fillForm();
    fireEvent.change(container.querySelector('input[name="_honey"]')!, { target: { value: 'spam' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByText('Thank You!')).not.toBeInTheDocument();
  });
});
