import test from 'node:test';
import assert from 'node:assert/strict';
import {
  euclideanDistance,
  manhattanDistance,
  computeRegressionMetrics,
  computeClassificationMetrics,
  predictKNN,
  fitAndPredictGaussianNB,
  fitLinearRegressionOLS,
  stepLinearRegressionGD,
  sigmoid,
  trainLogisticRegression,
  trainLinearSVM,
  giniImpurity,
  entropyImpurity,
  buildDecisionTree,
  predictDecisionTree,
  trainRandomForest,
  predictRandomForest,
  computePCA2D,
  generateSwissRoll3D,
  computeManifold2DEmbedding,
  runKMeans,
  evaluateHaarWindow,
  predictStudentPerformance,
  estimateHousePrice,
  classifyTextNaiveBayes,
} from './mlMath';

test('distance metrics calculate exact euclidean and manhattan distances', () => {
  assert.equal(euclideanDistance([0, 0], [3, 4]), 5);
  assert.equal(manhattanDistance([1, 2], [4, 6]), 7);
});

test('regression metrics match exact analytical values', () => {
  const m = computeRegressionMetrics([2, 4, 6], [2, 5, 5]);
  // errors: 0, -1, 1 -> MAE = 2/3, MSE = 2/3, R2 = 1 - (2 / 8) = 0.75
  assert.ok(Math.abs(m.mae - 2 / 3) < 1e-6);
  assert.ok(Math.abs(m.mse - 2 / 3) < 1e-6);
  assert.ok(Math.abs(m.r2 - 0.75) < 1e-6);
});

test('classification metrics compute accuracy, precision, recall, f1, and confusion matrix', () => {
  const res = computeClassificationMetrics([1, 1, 0, 0], [1, 0, 0, 1]);
  // TP=1, FN=1, TN=1, FP=1 -> acc=0.5, prec=0.5, rec=0.5, f1=0.5
  assert.equal(res.accuracy, 0.5);
  assert.equal(res.precision, 0.5);
  assert.equal(res.recall, 0.5);
  assert.equal(res.f1, 0.5);
  assert.deepEqual(res.confusionMatrix, [
    [1, 1],
    [1, 1],
  ]);
});

test('kNN selects k closest neighbors and votes accurately', () => {
  const data = [
    { x: 0, y: 0, label: 0 },
    { x: 0.2, y: 0.2, label: 0 },
    { x: 3, y: 3, label: 1 },
    { x: 3.2, y: 3.1, label: 1 },
  ];
  const res0 = predictKNN(data, { x: 0.1, y: 0.1 }, 3);
  assert.equal(res0.predictedLabel, 0);
  assert.equal(res0.neighbors.length, 3);

  const res1 = predictKNN(data, { x: 2.9, y: 3.0 }, 2);
  assert.equal(res1.predictedLabel, 1);
});

test('Gaussian Naive Bayes yields normalized posteriors summing to 1', () => {
  const data = [
    { x: -2, y: -2, label: 0 },
    { x: -1.5, y: -1.8, label: 0 },
    { x: 2, y: 2, label: 1 },
    { x: 2.5, y: 1.8, label: 1 },
  ];
  const nb = fitAndPredictGaussianNB(data, { x: 2.2, y: 2.1 });
  assert.equal(nb.predictedClass, 1);
  const sumPost = (nb.posteriors[0] ?? 0) + (nb.posteriors[1] ?? 0);
  assert.ok(Math.abs(sumPost - 1) < 1e-6);
});

test('Linear Regression OLS recovers exact linear function y = 2x + 1', () => {
  const pts = [
    { x: 0, y: 1 },
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 7 },
  ];
  const ols = fitLinearRegressionOLS(pts);
  assert.ok(Math.abs(ols.slope - 2) < 1e-6);
  assert.ok(Math.abs(ols.intercept - 1) < 1e-6);
  assert.ok(Math.abs(ols.metrics.r2 - 1) < 1e-6);

  const gd = stepLinearRegressionGD(pts, 0, 0, 0.05);
  assert.ok(gd.slope > 0);
});

test('Logistic Regression separates linearly separable classes', () => {
  assert.equal(sigmoid(0), 0.5);
  const data = [
    { x: -2, y: -2, label: 0 },
    { x: -1, y: -1.5, label: 0 },
    { x: 2, y: 2, label: 1 },
    { x: 1.5, y: 2.5, label: 1 },
  ];
  const model = trainLogisticRegression(data, 150, 0.2);
  assert.ok(sigmoid(model.w1 * 2 + model.w2 * 2 + model.b) > 0.8);
  assert.ok(sigmoid(model.w1 * -2 + model.w2 * -2 + model.b) < 0.2);
  assert.ok(model.lossHistory[model.lossHistory.length - 1] < model.lossHistory[0]);
});

test('Linear SVM computes separating hyperplane and positive margin', () => {
  const data = [
    { x: -2, y: -2, label: 0 },
    { x: -1.5, y: -2.2, label: 0 },
    { x: 2, y: 2, label: 1 },
    { x: 2.2, y: 1.5, label: 1 },
  ];
  const svm = trainLinearSVM(data, 1.5, 250, 0.03);
  assert.ok(svm.marginWidth > 0);
  assert.ok(svm.w1 * 2 + svm.w2 * 2 + svm.b > 0);
  assert.ok(svm.w1 * -2 + svm.w2 * -2 + svm.b < 0);
});

test('Decision Tree and Random Forest calculate impurity and classify cleanly', () => {
  assert.equal(giniImpurity([1, 1, 1, 1]), 0);
  assert.equal(giniImpurity([0, 0, 1, 1]), 0.5);
  assert.equal(entropyImpurity([0, 1]), 1);

  const data = [
    { x: -2, y: 0, label: 0 },
    { x: -1, y: 1, label: 0 },
    { x: -1.5, y: -1, label: 0 },
    { x: 2, y: 0, label: 1 },
    { x: 1.5, y: 1, label: 1 },
    { x: 2.5, y: -1, label: 1 },
  ];
  const tree = buildDecisionTree(data, 2, 'gini');
  assert.equal(predictDecisionTree(tree, { x: -2, y: 0 }), 0);
  assert.equal(predictDecisionTree(tree, { x: 2, y: 0 }), 1);

  const forest = trainRandomForest(data, 5, 2, 12);
  assert.equal(forest.length, 5);
  assert.equal(predictRandomForest(forest, { x: 2, y: 0 }).prediction, 1);
});

test('PCA computes orthogonal eigenvectors and variance ratios summing to 1', () => {
  const pts = [
    { x: -2, y: -2 },
    { x: -1, y: -1 },
    { x: 0, y: 0 },
    { x: 1, y: 1 },
    { x: 2, y: 2 },
  ];
  const pca = computePCA2D(pts);
  assert.ok(pca.explainedVarianceRatio[0] > 0.99);
  const sumVar = pca.explainedVarianceRatio[0] + pca.explainedVarianceRatio[1];
  assert.ok(Math.abs(sumVar - 1) < 1e-6);
  const dot = pca.eigenvectors[0][0] * pca.eigenvectors[1][0] + pca.eigenvectors[0][1] * pca.eigenvectors[1][1];
  assert.ok(Math.abs(dot) < 1e-6);
});

test('Manifold learning generates Swiss Roll 3D and computes 2D embeddings', () => {
  const roll = generateSwissRoll3D(60);
  assert.equal(roll.length, 60);
  const iso = computeManifold2DEmbedding(roll, 'isomap', 8);
  assert.equal(iso.length, 60);
});

test('k-Means separates two distinct clusters deterministically', () => {
  const pts = [
    { x: -5, y: -5 },
    { x: -4.8, y: -5.2 },
    { x: -5.1, y: -4.9 },
    { x: 5, y: 5 },
    { x: 5.2, y: 4.8 },
    { x: 4.9, y: 5.1 },
  ];
  const km = runKMeans(pts, 2, 10, 42);
  assert.equal(km.centroids.length, 2);
  assert.notEqual(km.assignments[0], km.assignments[3]);
});

test('Haar sliding window and digital artifacts produce valid deterministic outputs', () => {
  // Bright cheeks, dark eyes
  const grid = Array.from({ length: 10 }, (_, r) =>
    Array.from({ length: 10 }, () => (r >= 2 && r <= 4 ? 0.1 : 0.85))
  );
  const win = evaluateHaarWindow(grid, 0, 0, 10, 0.65);
  assert.equal(win.isPositive, true);

  const student = predictStudentPerformance({
    studyHoursPerWeek: 15,
    attendancePct: 92,
    priorGpa: 3.6,
    practiceTestsCompleted: 5,
  });
  assert.ok(student.predictedScore > 80);

  const house = estimateHousePrice({
    sqft: 2000,
    bedrooms: 3,
    bathrooms: 2,
    ageYears: 10,
    locationTier: 'suburban',
  });
  assert.ok(house.estimatedPrice > 300000);

  const spam = classifyTextNaiveBayes('Urgent free cash prize offer click now');
  assert.equal(spam.label, 'Spam / Promotional');
  const ham = classifyTextNaiveBayes('Please review the project report before team meeting');
  assert.equal(ham.label, 'Legitimate / Ham');
});
