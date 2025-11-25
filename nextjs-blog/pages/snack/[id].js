import Layout from '../../components/layout';
import { getAllPostIds, getPostData } from '../../lib/posts';
import Head from 'next/head';
import utilStyles from '../../styles/utils.module.css';

export default function SnackPost({ postData }) {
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
  const paths = await getAllPostIds('snack');
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const postData = await getPostData('snack', params.id);
  return {
    props: {
      postData,
    },
  };
}
