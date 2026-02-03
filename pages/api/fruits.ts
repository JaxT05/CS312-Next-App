import type { NextApiRequest, NextApiResponse } from "next";

type responseItemType = {
    name: string;
    family: string;
}

export const fetchFruits = async () => {
        const url = 'https://www.fruityvice.com/api/fruit/all';
        let data; 
        try {
            const response = await fetch(url);
            data = (await response.json()) as responseItemType[];
        } catch (error) {
            return error;
        }
        const names = data.map( (item) => {
            return { name: item.name, family: item.family };
        });
         return names;
}
export default fetchFruits;