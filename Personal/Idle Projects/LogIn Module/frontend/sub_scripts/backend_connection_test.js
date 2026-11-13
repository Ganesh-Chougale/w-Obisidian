
import { showToast } from './ui_elements/toast.js';

export const testBackend = async () => {
    try {
        const response = await fetch('http://localhost:3000/IsOnline');
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        showToast('Backend connection is online!', 'success');
        console.log('Backend Connection:', data);
        return data;
    }
    catch (error) {
        showToast('Backend connection is offline!', 'danger');
        console.error('Backend Connection Failed:', error);
        return null;
    }
};
