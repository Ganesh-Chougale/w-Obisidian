
import { showToast } from './ui_elements/toast.js';

const BASE_URL = 'http://localhost:3000';

export const testBackend = async () => {
    try {
        const response = await fetch(`${BASE_URL}/IsOnline`);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        showToast('Backend connection is online!', 'success');

        console.log('Backend Connection:', data);

        return data;

    } catch (error) {

        showToast('Backend connection is offline!', 'danger');

        console.error('Backend Connection Failed:', error);

        return null;
    }
};


export const testDatabase = async () => {
    try {
        const response = await fetch(`${BASE_URL}/DBOnline`);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (!data.success) {
            throw new Error(data.message);
        }

        showToast('Database connection is online!', 'success');

        console.log('Database Connection:', data);

        return data;

    } catch (error) {

        showToast('Database connection failed!', 'danger');

        console.error('Database Connection Failed:', error);

        return null;
    }
};
