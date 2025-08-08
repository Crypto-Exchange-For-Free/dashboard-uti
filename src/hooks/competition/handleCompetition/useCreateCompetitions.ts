import { useMutation } from "react-query";
import { apiCompetition } from "../apiCompetition";
import { CREATE_COMPETITION_DETAIL } from "../constants";
import { Competition } from "../types";

export async function createCompetition(body: Competition) {
    const endpoint = `/competitions`;
    return await apiCompetition('post')(endpoint, body);
}

export function useCreateCompetition() {
    return useMutation(
        [CREATE_COMPETITION_DETAIL],
        (body: Competition) => createCompetition(body)
    )
}