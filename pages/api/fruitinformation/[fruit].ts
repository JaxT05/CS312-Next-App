import type { NextApiRequest, NextApiResponse } from "next";

type FruitDetailType = {
    fruit: string;
    family: string;
    calories?: number;
}

export default async function handler 
(   req: NextApiRequest,
    res: NextApiResponse):
    Promise<NextApiResponse<FruitDetailType> | void> {
        return res.status(200).json ({
            fruit: req.query.fruit,
            family: "Musaceae",
            calories: 96
        })
}