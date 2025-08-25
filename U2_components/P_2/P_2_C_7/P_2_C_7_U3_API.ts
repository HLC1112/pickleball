import axios from 'axios';

const API_BASE_URL = '/auth';

interface AppleAuthResponse {
    authToken: string;
    userId: string;
}

export async function appleOAuth(oauthToken: string): Promise<AppleAuthResponse> {
    try {
        const response = await axios.get<AppleAuthResponse>(`${API_BASE_URL}/apple`, {
            params: { oauthToken }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            throw new Error(error.response.data.reason || 'Apple OAuth failed');
        }
        throw new Error('An unknown error occurred during Apple OAuth');
    }
}