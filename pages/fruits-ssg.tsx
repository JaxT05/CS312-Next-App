import {
  GetStaticProps,
  GetStaticPropsContext,
  InferGetStaticPropsType,
  NextPage,
  PreviewData,
} from "next";
import { ParsedUrlQuery } from "querystring";
import { fetchFruits } from "./api/fruits";

type responseItemType = {
  name: string;
  family: string;
};

const FruitsSSG: NextPage = (
  props: InferGetStaticPropsType<typeof getStaticProps>,
) => {
  const output = props.names.map((item: responseItemType, idx: number) => {
    return (
      <li key={`name-${idx}`}>
        {item.name}: {item.family}
      </li>
    );
  });
  return <ul>{output}</ul>;
};

export const getStaticProps: GetStaticProps = async (
  context: GetStaticPropsContext<ParsedUrlQuery, PreviewData>,
) => {
  const names = await fetchFruits();
  return {
    props: {
      names,
    },
  };
};

export default FruitsSSG;
