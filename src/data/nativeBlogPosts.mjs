import { automationBlogPost } from './automationBlogPost.mjs';
import { automationSourcingBlogPost } from './automationSourcingBlogPost.mjs';
import { automationMatchedSetsBlogPost } from './automationMatchedSetsBlogPost.mjs';
import { spmBlogPost } from './spmBlogPost.mjs';
import { threeAxisComparisonBlogPost } from './threeAxisComparisonBlogPost.mjs';
import { threeAxisDesignBlogPost } from './threeAxisDesignBlogPost.mjs';
import { threeAxisPartsBlogPost } from './threeAxisPartsBlogPost.mjs';

// Native editorial posts share the archive, search and related-post pipeline.
export const nativeBlogPosts = [
  automationBlogPost,
  spmBlogPost,
  automationSourcingBlogPost,
  automationMatchedSetsBlogPost,
  threeAxisComparisonBlogPost,
  threeAxisDesignBlogPost,
  threeAxisPartsBlogPost,
];
