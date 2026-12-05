import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildResumePlainText,
  filterBlogs,
  filterIdeas,
  filterProjects,
  formatMiddleEllipsis,
  hasValidationErrors,
  searchPortfolioItems,
  toggleIdeaUpvote,
  validateContactForm,
  type CommandSearchEntry,
} from './portfolioLogic';
import { BLOG_POSTS, INITIAL_IDEAS, PROJECTS } from '../data/portfolioData';

test('filterProjects returns all projects for All and filters by specific category', () => {
  const all = filterProjects(PROJECTS, 'All');
  assert.equal(all.length, PROJECTS.length);

  const vision = filterProjects(PROJECTS, 'Computer Vision');
  assert.ok(vision.length >= 1);
  assert.ok(vision.every((item) => item.category === 'Computer Vision'));
});

test('filterBlogs filters by topic and search query case-insensitively', () => {
  const mlops = filterBlogs(BLOG_POSTS, 'MLOps', '');
  assert.ok(mlops.length >= 1);
  assert.ok(mlops.every((post) => post.topic === 'MLOps'));

  const byQuery = filterBlogs(BLOG_POSTS, 'All', 'onnx');
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'edge-vision-latency');

  const none = filterBlogs(BLOG_POSTS, 'LLMs', 'nonexistent-keyword-xyz');
  assert.equal(none.length, 0);
});

test('filterIdeas and toggleIdeaUpvote handle state transitions cleanly', () => {
  const exploring = filterIdeas(INITIAL_IDEAS, 'Exploring');
  assert.ok(exploring.every((idea) => idea.stage === 'Exploring'));

  const target = INITIAL_IDEAS[0];
  const initialVotes = target.upvotes;

  const firstToggle = toggleIdeaUpvote(INITIAL_IDEAS, [], target.id);
  assert.deepEqual(firstToggle.upvotedIds, [target.id]);
  assert.equal(
    firstToggle.ideas.find((i) => i.id === target.id)?.upvotes,
    initialVotes + 1,
  );

  const secondToggle = toggleIdeaUpvote(
    firstToggle.ideas,
    firstToggle.upvotedIds,
    target.id,
  );
  assert.deepEqual(secondToggle.upvotedIds, []);
  assert.equal(
    secondToggle.ideas.find((i) => i.id === target.id)?.upvotes,
    initialVotes,
  );
});

test('validateContactForm enforces name, valid email, and message length', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: '',
    message: 'short',
  });
  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Ali Raza',
    email: 'ali@example.com',
    subject: 'ML Consultation',
    message: 'Looking to deploy a PyTorch vision pipeline on Kubernetes.',
  });
  assert.equal(hasValidationErrors(valid), false);
});

test('formatMiddleEllipsis truncates long wallet addresses cleanly', () => {
  const xmr =
    '432YXDa71aRVf5Utf2qYHoik1wvwGEJQDKhK4iunQNh75Ew1aSTjqpdYoaEfHWMsapTpXhg2xDRdoSnd2KS8Lm9TM86JsQG';
  const shortened = formatMiddleEllipsis(xmr, 8, 6);
  assert.equal(shortened, '432YXDa7...86JsQG');
  assert.equal(formatMiddleEllipsis('short', 8, 6), 'short');
});

test('buildResumePlainText includes full name and education', () => {
  const resume = buildResumePlainText();
  assert.ok(resume.includes('Muhammad Muddasar Sabir'));
  assert.ok(resume.includes('COMSATS University Islamabad'));
});

test('searchPortfolioItems filters across pages, projects, blogs, and ideas', () => {
  const sample: CommandSearchEntry[] = [
    { id: 'p1', kind: 'Project', title: 'ONNX Visual Inspector', subtitle: 'Computer Vision · PyTorch', route: 'projects' },
    { id: 'b1', kind: 'Blog', title: 'Data Drift Loops', subtitle: 'MLOps · MLflow', route: 'blogs' },
  ];
  assert.equal(searchPortfolioItems('', sample).length, 2);
  assert.equal(searchPortfolioItems('onnx', sample).length, 1);
  assert.equal(searchPortfolioItems('mlflow', sample)[0].route, 'blogs');
});
