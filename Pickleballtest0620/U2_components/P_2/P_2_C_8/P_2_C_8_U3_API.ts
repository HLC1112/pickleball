import axios from 'axios';

const API_BASE_URL = '/auth';

interface FacebookAuthResponse {
    authToken: string;
    userId: string;
}

export async function facebookOAuth(oauthToken: string): Promise<FacebookAuthResponse> {
    try {
        const response = await axios.get<FacebookAuthResponse>(`${API_BASE_URL}/facebook`, {
            params: { oauthToken }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            throw new Error(error.response.data.reason || 'Facebook OAuth failed');
        }
        throw new Error('An unknown error occurred during Facebook OAuth');
    }
}