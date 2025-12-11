// import fs from 'fs';
// import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import got from 'got'; // Install with: npm install got@9.6.0



// WordPress REST API endpoint
const dataURL = "https://dev-srjc-fall-2025-cs55-13.pantheonsite.io/wp-json/wp/v2";
           
//types of posts: homes, cars, snacks and creams

const getcollectionURL = (type) => `${dataURL}/${type}`;
const getSinglePostURL = (type, id) => `${dataURL}/${type}/${id}`;

export async function getSortedPostsData(type) {
const dataURL = getcollectionURL(type);

try {
// JSON data from WordPress
const jsonString = await got(dataURL);
const posts = JSON.parse(jsonString.body);
//console.log(posts);
// Sort posts by date descending
const sortedPosts = posts.sort((a, b) => (a.title.rendered < b.title.rendered ? 1 : -1));

// Return array of objects
return sortedPosts.map(post => ({
id: post.id.toString(),
title: post.title.rendered,
date: post.date || null,
}));
} catch (error) {
console.log('getSortedPostsData error', type, error);
return [];
}
}

export async function getAllPostIds(type) {
const dataURL = getcollectionURL(type);

try {
const jsonString = await got(dataURL);
const posts = JSON.parse(jsonString.body);

return posts.map(post => ({
params: {
id: post.id.toString()
},
}));
} catch (error) {
console.log('getSortedPostsData error', type, error);
return [];
}
}


export async function getPostData(type, id) {
const singlePostURL = getSinglePostURL(type, id);

try {
const jsonString = await got(singlePostURL);
const post = JSON.parse(jsonString.body);

// Convert post content (HTML) into processed HTML string

const processedContent = await remark().use(html).process(post.acf.description || '');
const contentHtml = processedContent.toString();
//const rawContent = post.acf?.description 
  //  || post.acf?.descriptions 
   // || '';

//const processedContent = await remark().use(html).process(rawContent);
//const contentHtml = processedContent.toString();


return {
id: post.id.toString(),
title: post.title.rendered,
contentHtml,
};
} catch (error) {
console.log('getSortedPostsData error', type, error);
return { id, title: "Post Not Found" };
}
}

// Car WordPress REST API endpoint

