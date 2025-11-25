// `Head` lets us modify the HTML document head (title, meta tags)
import Head from 'next/head';
// `Layout` provides consistent page framing (header/footer). `siteTitle` is a shared title constant.
import Layout, { siteTitle } from '../components/layout';
// Shared utility CSS classes for typography and spacing
import utilStyles from '../styles/utils.module.css';
import Image from 'next/image';

// Data helper: reads markdown posts and returns them sorted by date
import { getSortedPostsData } from '../lib/posts';
// `Link` for client-side route transitions
import Link from 'next/link';
// Small date formatting component used across the site
import Date from '../components/date'; 

export async function getStaticProps() {
  
  // fetch each content type from WordPress
  const homePosts = await getSortedPostsData('home');
  const carPosts = await getSortedPostsData('car');
  const snackPosts = await getSortedPostsData('snack');
  const creamPosts = await getSortedPostsData('cream');

  // Runs at build time. Fetches all posts (from `posts/` markdown files)
  // and passes them as props to the page component for static generation.
  //const allPostsData = await getSortedPostsData();
  return {
    props: {
      homePosts,
      carPosts,
      snackPosts,
      creamPosts,
    },
  };
}

export default function Home({ homePosts, carPosts, snackPosts, creamPosts }) {
  return (
    <Layout home>
    <Head>
      <title>{siteTitle}</title>
    </Head>
   <main className="page-container">
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <div className="info-card"> 
          <h4 className="page-title">Final Headless CMS-Powered App</h4>

         <p>For my final project, I developed a Headless CMS-powered web application using WordPress as the CMS and Next.js
           for the front end. The goal was to create a modern, dynamic website that pulls structured content from custom WordPress REST API endpoints.
         </p>
         <p>I created four custom post types in WordPress: Homes, Cars, Snacks, and Creams, using Advanced Custom Fields (ACF)
           for custom fields. The content is stored in the WordPress database and accessed through custom REST API endpoints.</p>

        <p>On the Next.js side, I updated index.js and post.js, and also added each to have its own folder and [id].js page for individual items.</p>

        <p>The homepage features lists for each post type, linking to detailed pages with descriptions and images. I also added custom CSS styling,
           including a new color palette for a clean design.</p>
         
        </div>
        
       <div className="info-card">
          {/*Homes */}
        <h3 className={utilStyles.headingLg}>🏡Homes</h3>
        <p>Home of a headless CMS-powered app delivers dynamic introductory content such as messages, featured articles, announcements, and quick navigation links.
           Editors can update homepage text, images or highlight sections inside the CMS.</p>
        <ul className={utilStyles.list}>
          {homePosts.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/home/${id}`}>{title}</Link>
              <br />
              {date && (
              <small className={utilStyles.lightText}>
                <date dateString={date} />
              </small>
              )}
            </li>
          ))}
           <Image
                      priority
                      src="/images/home.jpg"
                      className={utilStyles.borderCircle}
                      height={80}
                      width={150}
                      alt=""
                    />
        </ul>
        </div>

        {/*Cars */}

        <div className="info-card">
        <h3 className={utilStyles.headingLg}>🚗Cars</h3>
        <p>Cars stores structured vehicle information such as make, model, year, price, features, and images. The headless CMS acts as a database where editors or admins can add new car listings, update availability, and manage galleries. </p>
        <ul className={utilStyles.list}>
          {carPosts.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/car/${id}`}>{title}</Link>
              <br />
               {date && (
              <small className={utilStyles.lightText}>
                <date dateString={date} />
              </small>
              )}
            </li>
          ))}
          <Image
             priority
             src="/images/car.jpg"
             className={utilStyles.borderCircle}
             height={80}
             width={150}
             alt=""
            />
        </ul>
       </div>

       {/*Snacks */}

        <div className="info-card">
        <h3 className={utilStyles.headingLg}>🍿Snacks</h3>
        <p>Snacks simple content types like snack descriptions, prices, nutrition facts, and photos. This content is managed in the CMS for easy updates to menus or product catalogs without modifying the app’s code.</p>
        <ul className={utilStyles.list}>
          {snackPosts.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/snack/${id}`}>{title}</Link>
              <br />
               {date && (
              <small className={utilStyles.lightText}>
                <date dateString={date} />
              </small>
              )}
            </li>
          ))}
           <Image
             priority
             src="/images/snack.jpg"
             className={utilStyles.borderCircle}
             height={80}
             width={150}
             alt=""
            />
        </ul>
       </div>

        {/*Creams */}

        <div className="info-card">
            <h3 className={utilStyles.headingLg}>🧴Creams</h3>
            <p>Creams manages skincare, cosmetic, or beauty cream details, including ingredients, usage instructions, product images, and availability. 
              The CMS gives editors control over product launches.</p>
        <ul className={utilStyles.list}>
          {creamPosts.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/cream/${id}`}>{title}</Link>
                <br />
                {date && ( 
              <small className={utilStyles.lightText}>
                <date dateString={date} />
              </small>
              )}
            </li>
          ))}
           <Image
             priority
             src="/images/cream.jpg"
             className={utilStyles.borderCircle}
             height={80}
             width={150}
             alt=""
            />
        </ul>
        
        </div>
      </section>
    </main>
    </Layout>
   
  );
}