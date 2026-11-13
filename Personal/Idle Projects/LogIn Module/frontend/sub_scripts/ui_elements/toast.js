
export function showToast(message, type = 'success', delay = 3500) {

    const container = document.getElementById('toastContainer');

    if (!container) {
        console.error('Toast container not found.');
        return;
    }

    const toast = document.createElement('div');

    toast.className = `toast align-items-center text-bg-${type} border-0`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.setAttribute('aria-atomic', 'true');

    const wrapper = document.createElement('div');
    wrapper.className = 'd-flex';

    const body = document.createElement('div');
    body.className = 'toast-body';
    body.textContent = message;

    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'btn-close btn-close-white me-2 m-auto';
    closeButton.setAttribute('data-bs-dismiss', 'toast');
    closeButton.setAttribute('aria-label', 'Close');

    wrapper.append(body, closeButton);
    toast.appendChild(wrapper);

    container.appendChild(toast);

    const toastInstance = new bootstrap.Toast(toast, {
        animation: true,
        autohide: true,
        delay: delay
    });

    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    }, { once: true });

    toastInstance.show();
}