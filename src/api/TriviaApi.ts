import axios from "axios";
import type {Difficulty, DataItem} from "../types/DataItem.ts";
import {API_CONFIG, type ApiConfig} from "./ApiConfig.ts";

interface ServerResponse {
    results: QuestionItem[];
}

interface QuestionItem {
    category: string;
    difficulty: Difficulty;
}

export type FetchQuestions = (
    amount: number,
    apiConfig?: ApiConfig,
) => Promise<DataItem[]>;

export const fetchQuestions: FetchQuestions = async (
    amount,
    apiConfig = API_CONFIG,
) => {

    if (amount === 0) {
        return [];
    }

    return axios.get<DataItem[]>(
        apiConfig.API_ENDPOINT_URL,
        {
            baseURL: apiConfig.BASE_URL,
            params: { amount },
            transformResponse: (r) => {
                const data = JSON.parse(r) as ServerResponse;
                return data.results?.map(item => ({
                    mainSlice: item.category,
                    detailedSlice: item.difficulty
                } as DataItem)) ?? [];
            },
        },
    ).then(r => r.data);
};