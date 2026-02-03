import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

const Hello: NextPage = () => {
  return (
    <div>
      <Head>
        <title>About Page</title>
        <meta property="og:title" content="About Page" key="title" />
      </Head>
      <div>This is the about page.</div>
      <div>
        <a href="https://www.fruityvice.com/#1">External Link to a Fruit API</a>
        <p>A link component for the</p>
        <Link href="/components/weather"> fruit display</Link>
        <Image src="/globe.svg" alt="Globe Logo" width={72} height={16} />
      </div>
      <div>
        <h2>
          <Link href="/fruits-ssg">Static Site Generation</Link>
        </h2>
        <h2>
          <Link href="/fruits-ssr">Server Side Rendering</Link>
        </h2>
        <h2>
          <Link href="/api/fruitinformation/banana">Dynamic Route</Link>
        </h2>
      </div>
    </div>
  );
};

export default Hello;
