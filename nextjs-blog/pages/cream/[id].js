import Layout from '../../components/layout';
import { getAllPostIds, getPostData } from '../../lib/posts';
import Head from 'next/head';
import utilStyles from '../../styles/utils.module.css';

export default function CreamPost({ postData }) {
  return (
    <Layout>
      <Head>
        <title>{postData.title.rendered}</title>
      </Head>

      <article>
        <h1 className={utilStyles.headingXl}>{postData.title.rendered}</h1>
        <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
      </article>
    </Layout>
  );
}

export async function getStaticPaths() {
  const paths = await getAllPostIds('cream');
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const postData = await getPostData('cream', params.id);
  return {
    props: {
      postData,
    },
  };
}
