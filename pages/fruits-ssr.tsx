import type {
  GetServerSideProps,
  GetServerSidePropsContext,
  InferGetServerSidePropsType,
  NextPage,
  PreviewData,
} from "next";
import { ParsedUrlQuery } from "querystring";
import { fetchFruits } from "./api/fruits";

type responseItemType = {
  name: string;
  family: string;
};

const FruitsSSR: NextPage = (
  props: InferGetServerSidePropsType<typeof getServerSideProps>,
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

export const getServerSideProps: GetServerSideProps = async (
  context: GetServerSidePropsContext<ParsedUrlQuery, PreviewData>,
) => {
  const names = await fetchFruits();
  return {
    props: {
      names,
    },
  };
};

export default FruitsSSR;
