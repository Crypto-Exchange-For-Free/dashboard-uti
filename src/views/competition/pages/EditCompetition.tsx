import { COMPETITION_DETAIL } from "@/hooks/competition/constants";
import { useEditCompetition } from "@/hooks/competition/handleCompetition/useEditCompetition";
import { useFetchCompetitionDetail } from "@/hooks/competition/handleCompetition/useFetchCompetitionDetail";
import { CompetitionFormValues } from "@/hooks/competition/types";
import { useMarkets } from "@/hooks/markets/useMarkets";
import { currenciesState } from "@/recoils";
import { useEffect } from "react";
import { useQueryClient } from "react-query";
import { useParams } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { CompetitionDetailNoId } from "../components/CompetitionDetailNoId";

export function EditCompetition() {
    const { competitionId } = useParams();
    const queryClient = useQueryClient();

    useEffect(() => {
        queryClient.invalidateQueries(COMPETITION_DETAIL);
    }, []);
    const currencies = useRecoilValue(currenciesState);
    const { data: markets, isLoading } = useMarkets();
    const { data: competitionResponse, isLoading: competitionLoading } = useFetchCompetitionDetail({
        competitionId: competitionId || "",
        autoRefetch: false,
    });
    const { mutate: editCompetitionMutate } = useEditCompetition(competitionId || "");

    const formData: CompetitionFormValues = {
        ...competitionResponse?.data.competition,
        marketIds: competitionResponse?.data.competition.marketIds?.split(',') ?? [],
        awards: competitionResponse?.data?.awards ?? [],
        totalAwards: competitionResponse?.data.totalAwards,
    } as CompetitionFormValues;

    return (
        <CompetitionDetailNoId
            mutateFunction={editCompetitionMutate}
            initFormValue={ formData }
            isLoading={competitionLoading || isLoading}
            mode="edit"
            currencies={currencies}
            markets={markets ?? []}
        />
    )
}