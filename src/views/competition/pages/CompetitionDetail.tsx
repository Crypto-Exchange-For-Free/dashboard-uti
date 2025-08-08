import { useFetchCompetitionDetail } from "@/hooks/competition/handleCompetition/useFetchCompetitionDetail";
import { CompetitionFormValues } from "@/hooks/competition/types";
import { useMarkets } from "@/hooks/markets/useMarkets";
import { currenciesState } from "@/recoils";
import { useParams } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { CompetitionDetailNoId } from "../components/CompetitionDetailNoId";

export function CompetitionDetail() {
    const { competitionId } = useParams();
    const currencies = useRecoilValue(currenciesState);
    const { data: markets, isLoading } = useMarkets();
    const { data: competitionResponse, isLoading: competitionLoading } = useFetchCompetitionDetail({ competitionId: competitionId || "" });

    const formData: CompetitionFormValues = {
        ...competitionResponse?.data.competition,
        marketIds: competitionResponse?.data.competition.marketIds?.split(',') ?? [],
        awards: competitionResponse?.data?.awards ?? [],
        totalAwards: competitionResponse?.data.totalAwards,
    } as CompetitionFormValues;

    return (
        <CompetitionDetailNoId
            initFormValue={formData}
            isLoading={competitionLoading || isLoading}
            mode="detail"
            currencies={currencies}
            markets={markets ?? []}
        />
    )
}