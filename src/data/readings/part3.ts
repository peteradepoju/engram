import { type ReadingMap, r, s } from "./types";

// Part 3, Weeks 54 onwards: machine learning. Elements of Statistical Learning and
// Bishop carry most of the weight, with Shalev-Shwartz and Ben-David for the theory
// and Rasmussen and Williams, Koller and Friedman and Särkkä where a week is theirs.

export const PART3: ReadingMap = {
  // ---------- Week 54: what learning from data means ----------
  w054d1: [
    r("shalev", "Chapter 2, §2.1 to 2.3", "The formal learning model: a hypothesis class, a distribution and a loss. Everything later is this.", "pp. 33 to 42"),
    s("esl", "Chapter 2, §2.1 to 2.4", "The same setting with the statistician's vocabulary and the curse of dimensionality.", "pp. 9 to 28"),
  ],
  w054d2: [
    r("goodfellow", "Chapter 5, §5.2 to 5.4", "Capacity, overfitting, underfitting and the no-free-lunch theorem, with the figures that make it stick.", "pp. 107 to 126"),
    s("islp", "Chapter 2, §2.2", "Flexibility against interpretability, illustrated on data you can see."),
  ],
  w054d3: [
    r("esl", "Chapter 7, §7.1 to 7.2 and §7.10", "Training error against test error, the optimism of the training error, and cross-validation.", "pp. 219 to 228 and 241 to 249"),
  ],
  w054d4: [
    r("esl", "Chapter 7, §7.3", "The bias-variance decomposition derived, and its behaviour for k nearest neighbours and ridge.", "pp. 223 to 228"),
    s("goodfellow", "Chapter 5, §5.4", "The same decomposition with estimator language attached.", "pp. 119 to 126"),
  ],
  w054d5: [
    r("goodfellow", "Chapter 5, §5.5 to 5.6", "What more data buys you, how it depends on capacity, and maximum likelihood as the default estimator.", "pp. 126 to 136"),
    s("shalev", "Chapter 5, §5.1 to 5.2", "The bias-complexity trade-off stated as a theorem, which Week 67 will prove.", "pp. 60 to 66"),
  ],
  w054d6: [
    r("goodfellow", "Chapter 5, all of it", "Machine learning basics in one long chapter. The best single preparation for the rest of Part 3.", "pp. 96 to 161"),
  ],

  // ---------- Week 55: regression and regularisation ----------
  w055d1: [
    r("esl", "Chapter 3, §3.1 to 3.2", "Least squares, its sampling distribution, and the tests and intervals that follow.", "pp. 43 to 56"),
    s("mml", "Chapter 9, §9.1 to 9.2", "Least squares as maximum likelihood, derived rather than asserted.", "pp. 289 to 301"),
  ],
  w055d2: [
    r("esl", "Chapter 3, §3.4.1", "Ridge regression, and the shrinkage of each singular direction written out explicitly.", "pp. 61 to 68"),
    s("mml", "Chapter 9, §9.2.2", "The same estimator seen as MAP with a Gaussian prior.", "pp. 301 to 306"),
  ],
  w055d3: [
    r("esl", "Chapter 3, §3.4.2 to 3.4.3", "The lasso, subset selection and ridge compared, with the geometry of the constraint regions.", "pp. 68 to 79"),
    s("sparsity", "Chapter 2, §2.1 to 2.4", "Soft thresholding derived, and coordinate descent for the lasso.", "pp. 7 to 25"),
  ],
  w055d4: [
    r("esl", "Chapter 3, §3.8", "Path algorithms: least angle regression, and how a whole path costs about one fit.", "pp. 86 to 94"),
    s("sparsity", "Chapter 4, §4.2", "The elastic net, and when correlated predictors make it the right choice.", "pp. 55 to 62"),
  ],
  w055d5: [
    r("kass", "Chapter 14, §14.1 to 14.4", "Regularised generalised linear models fitted to neural data, with the design matrix built properly."),
    s("dayan", "Chapter 2, §2.4", "The receptive field estimation problem that the regularisation is for."),
  ],
  w055d6: [
    r("esl", "Chapter 3, all of it", "Linear methods for regression whole: the chapter working neuroscientists reach for most often.", "pp. 43 to 99"),
  ],

  // ---------- Week 56: classification ----------
  w056d1: [
    r("esl", "Chapter 4, §4.4", "Logistic regression, its likelihood, Newton steps and the interpretation of its coefficients.", "pp. 119 to 128"),
    s("murphy1", "Chapter 10, §10.1 to 10.2", "The same model with modern notation and the loss surface drawn.", "pp. 333 to 350"),
  ],
  w056d2: [
    r("murphy1", "Chapter 10, §10.3", "Multinomial logistic regression and the softmax, including its over-parameterisation.", "pp. 351 to 360"),
    s("bishop", "Chapter 4, §4.3", "Bishop's derivation, with the iteratively reweighted least squares step."),
  ],
  w056d3: [
    r("esl", "Chapter 4, §4.3", "Linear and quadratic discriminant analysis, and regularised discriminant analysis in between.", "pp. 106 to 119"),
    s("murphy1", "Chapter 9, §9.1 to 9.3", "Gaussian discriminant analysis and naive Bayes as the same model with different covariances.", "pp. 309 to 330"),
  ],
  w056d4: [
    r("murphy1", "Chapter 5, §5.1 to 5.3", "Bayes decision theory, loss matrices, and ROC and precision-recall curves done properly.", "pp. 163 to 190"),
  ],
  w056d5: [
    r("dayan", "Chapter 3, §3.2", "Discrimination from population activity, which is what a decoder's accuracy measures."),
    s("kass", "Chapter 17, the sections on classification", "Classification applied to neural data, with the cross-validation caveats."),
  ],
  w056d6: [
    r("bishop", "Chapter 4, all of it", "Linear models for classification whole: discriminant functions, probabilistic generative and discriminative models."),
  ],

  // ---------- Week 57: kernels ----------
  w057d1: [
    r("shalev", "Chapter 16, §16.1 to 16.2", "Feature maps, the kernel trick, and the representer theorem that makes it legal.", "pp. 215 to 224"),
    s("bishop", "Chapter 6, §6.1 to 6.2", "Kernel construction rules, and dual representations."),
  ],
  w057d2: [
    r("murphy1", "Chapter 17, §17.1 to 17.3", "Kernel ridge regression and its connection to Gaussian processes, which Week 64 takes up.", "pp. 573 to 600"),
    s("gpml", "Chapter 2, §2.1", "The weight-space view, which is kernel ridge regression under another name.", "pp. 7 to 13"),
  ],
  w057d3: [
    r("shalev", "Chapter 15, §15.1 to 15.2", "Hard and soft margin support vector machines, with the margin maximisation derived.", "pp. 202 to 210"),
    s("esl", "Chapter 12, §12.1 to 12.2", "The same classifier in statistical language, with the hinge loss identified.", "pp. 417 to 425"),
  ],
  w057d4: [
    r("esl", "Chapter 12, §12.2 to 12.3", "The dual problem, support vectors, and kernel support vector machines in practice.", "pp. 420 to 438"),
    s("shalev", "Chapter 15, §15.3 to 15.5", "Duality and the optimisation algorithms, including why the dual is sparse.", "pp. 210 to 214"),
  ],
  w057d5: [
    r("murphy1", "Chapter 17, §17.3", "Choosing and combining kernels, and what each standard kernel assumes.", "pp. 590 to 600"),
    s("geron", "Chapter 5", "Kernel methods as a working engineer uses them, scaling included."),
  ],
  w057d6: [
    r("shalev", "Chapters 15 and 16", "Support vector machines and kernels together, stated and proved. The deep read of the week.", "pp. 202 to 234"),
  ],

  // ---------- Week 58: trees and ensembles ----------
  w058d1: [
    r("esl", "Chapter 9, §9.2.1 to 9.2.2", "Regression and classification trees: the greedy split, and the impurity measures compared.", "pp. 305 to 314"),
    s("islp", "Chapter 8, §8.1", "The same with worked examples and pictures of the partition."),
  ],
  w058d2: [
    r("esl", "Chapter 9, §9.2.2 to 9.2.4", "Cost-complexity pruning, missing values, and why trees are unstable.", "pp. 307 to 317"),
  ],
  w058d3: [
    r("esl", "Chapter 15, §15.1 to 15.4", "Bagging, then random forests, with the variance reduction argument and the out-of-bag estimate.", "pp. 587 to 604"),
  ],
  w058d4: [
    r("esl", "Chapter 10, §10.1 to 10.6 and §10.9 to 10.10", "AdaBoost as forward stagewise additive modelling, then gradient boosting.", "pp. 337 to 361"),
    s("islp", "Chapter 8, §8.2.3", "Boosting's three tuning parameters and what each does."),
  ],
  w058d5: [
    r("esl", "Chapter 10, §10.13, and Chapter 15, §15.3.2", "Partial dependence plots and variable importance, with their known failure modes.", "pp. 369 to 374 and 593 to 596"),
  ],
  w058d6: [
    r("esl", "Chapter 10, all of it", "Boosting and additive trees whole, including the statistical view that makes it respectable.", "pp. 337 to 387"),
  ],

  // ---------- Week 59: evaluation ----------
  w059d1: [
    r("esl", "Chapter 7, §7.10 to 7.12", "Cross-validation, the bootstrap estimate of prediction error, and which to trust when.", "pp. 241 to 257"),
    s("islp", "Chapter 5, §5.1", "k-fold cross-validation with the variance of the estimate shown."),
  ],
  w059d2: [
    r("murphy1", "Chapter 5, §5.1 to 5.3", "Choosing a metric for the question you are asking, rather than the one your library defaults to.", "pp. 163 to 190"),
    s("kass", "Chapter 12, the sections on explained variance", "What a proportion of variance explained means when the data are noisy, which is the noise ceiling."),
  ],
  w059d3: [
    r("esl", "Chapter 7, §7.10.2", "The wrong way to do cross-validation, in two pages, with the simulation that proves it wrong.", "pp. 245 to 247"),
    s("geron", "Chapter 2", "An end-to-end project where every preprocessing step sits inside the pipeline, which is the fix."),
  ],
  w059d4: [
    r("efron", "Chapter 12, §12.1 to 12.3", "Cross-validation and Cp as estimates with their own variance, so comparisons need care.", "pp. 208 to 220"),
    s("wasserman", "Chapter 10, §10.5", "The permutation test, which is how to compare two models without distributional assumptions."),
  ],
  w059d5: [
    r("efron", "Chapter 20, §20.1 to 20.3", "Inference after model selection: why a result found and tested on the same data is not a result.", "pp. 394 to 410"),
  ],
  w059d6: [
    r("esl", "Chapter 7, all of it", "Model assessment and selection whole: AIC, BIC, the effective number of parameters, cross-validation and the bootstrap.", "pp. 219 to 260"),
  ],

  // ---------- Week 60: clustering ----------
  w060d1: [
    r("esl", "Chapter 14, §14.3.1 to 14.3.8", "Dissimilarities, k-means, k-medoids and the practical matter of starting points.", "pp. 501 to 520"),
    s("shalev", "Chapter 22, §22.1 to 22.2", "Clustering as an ill-posed problem, and what k-means actually optimises.", "pp. 307 to 315"),
  ],
  w060d2: [
    r("bishop", "Chapter 9, §9.1 to 9.3", "k-means, then Gaussian mixtures and the EM algorithm, with the responsibilities derived."),
    s("murphy1", "Chapter 21, §21.4", "Mixture models for clustering, with the degeneracies named.", "pp. 715 to 730"),
  ],
  w060d3: [
    r("esl", "Chapter 14, §14.3.11", "The gap statistic, and the honest answer that the number of clusters is often not identifiable.", "pp. 519 to 522"),
    s("murphy1", "Chapter 21, §21.3", "Model selection for clustering, including stability as a criterion.", "pp. 705 to 715"),
  ],
  w060d4: [
    r("esl", "Chapter 14, §14.3.12, and §14.5.3", "Hierarchical clustering with the four linkages, then spectral clustering through the graph Laplacian.", "pp. 520 to 534 and 544 to 548"),
  ],
  w060d5: [
    r("kass", "Chapter 17, the sections on cluster analysis", "Clustering applied to neural measurements, with the feature choice treated as the hard part."),
  ],
  w060d6: [
    r("bishop", "Chapter 9, all of it", "Mixture models and EM whole, including the general EM proof that Week 63 needs."),
  ],

  // ---------- Week 61: latent factors and embeddings ----------
  w061d1: [
    r("murphy1", "Chapter 20, §20.2", "Factor analysis: shared structure against private noise, with the rotation problem admitted.", "pp. 681 to 695"),
    s("bishop", "Chapter 12, §12.2", "Probabilistic PCA and factor analysis derived as latent variable models."),
  ],
  w061d2: [
    r("esl", "Chapter 14, §14.7", "Independent component analysis: why non-Gaussianity identifies the sources where variance cannot.", "pp. 557 to 570"),
    s("hyvarinen", "Chapters 7 and 8", "ICA at book length: the model, then estimation by maximising non-Gaussianity."),
  ],
  w061d3: [
    r("esl", "Chapter 14, §14.6", "Non-negative matrix factorisation, parts-based representation, and its non-uniqueness.", "pp. 553 to 557"),
  ],
  w061d4: [
    r("murphy1", "Chapter 20, §20.4", "Manifold learning and t-SNE, with the crowding problem and the Student-t fix explained.", "pp. 705 to 720"),
    s("esl", "Chapter 14, §14.8 to 14.9", "Multidimensional scaling and self-organising maps, the ancestors of the same idea.", "pp. 570 to 580"),
  ],
  w061d5: [
    r("murphy1", "Chapter 20, §20.4 to 20.5", "UMAP alongside t-SNE, and what neither of them preserves.", "pp. 705 to 725"),
  ],
  w061d6: [
    r("esl", "Chapter 14, §14.5 to 14.9", "The unsupervised learning chapter's second half: PCA, ICA, NMF, scaling and embeddings in one argument.", "pp. 534 to 580"),
  ],

  // ---------- Week 62: graphical models ----------
  w062d1: [
    r("koller", "Chapter 3, §3.1 to 3.2", "Bayesian networks: the local factorisation, and the independencies it implies."),
    s("bishop", "Chapter 8, §8.1 to 8.2", "The same material in sixty pages rather than four hundred."),
  ],
  w062d2: [
    r("koller", "Chapter 3, §3.3", "d-separation stated and proved, with the three canonical structures."),
    s("barber", "Chapter 3, §3.1 to 3.3", "Independence read off graphs, with worked examples you can check."),
  ],
  w062d3: [
    r("koller", "Chapter 4, §4.1 to 4.3", "Markov random fields, factors, the Ising model, and the partition function problem."),
    s("barber", "Chapter 4, §4.1 to 4.2", "Undirected models and their Markov properties, compactly."),
  ],
  w062d4: [
    r("bishop", "Chapter 8, §8.4", "Factor graphs, the sum-product algorithm and max-sum, derived in the clearest account in print."),
    s("koller", "Chapter 10, §10.1 to 10.2", "Clique trees and the same algorithm's correctness, if you want the general case."),
  ],
  w062d5: [
    r("koller", "Chapter 20, §20.1 to 20.3", "Learning undirected models: the gradient, its expectation terms, and why sampling is needed."),
    s("goodfellow", "Chapter 16, §16.1 to 16.3", "Structured probabilistic models and energy-based models, with Boltzmann machines named.", "pp. 555 to 576"),
  ],
  w062d6: [
    r("bishop", "Chapter 8, all of it", "Graphical models whole: directed, undirected, and inference by message passing."),
  ],

  // ---------- Week 63: latent variables and variational inference ----------
  w063d1: [
    r("bishop", "Chapter 9, §9.4", "The evidence lower bound, and EM read as maximising it. Four pages that organise the whole week."),
    s("goodfellow", "Chapter 19, §19.1 to 19.2", "Inference as optimisation, and the lower bound stated from the deep learning side.", "pp. 629 to 640"),
  ],
  w063d2: [
    r("bishop", "Chapter 9, §9.3 to 9.4", "EM as coordinate ascent, with the E and M steps as two maximisations of one objective."),
    s("murphy2", "the chapter on expectation maximisation", "Variants: incremental, stochastic, and MAP-EM."),
  ],
  w063d3: [
    r("bishop", "Chapter 10, §10.1 to 10.2", "Mean-field variational inference, then the Gaussian mixture worked end to end."),
    s("murphy2", "the chapter on variational inference", "The same with current notation and the exponential family treatment."),
  ],
  w063d4: [
    r("prince", "Chapter 17, §17.1 to 17.5", "Variational autoencoders: the reparameterisation trick, amortised inference and the posterior collapse problem.", "pp. 323 to 345"),
    s("goodfellow", "Chapter 20, §20.10.3", "The same trick in its original setting.", "pp. 686 to 694"),
  ],
  w063d5: [
    r("sarkka", "Chapter 12, §12.1 to 12.3", "Parameter estimation in state-space models, which is what a latent model of spiking populations is."),
    s("dayan", "Chapter 10, §10.1 to 10.2", "Latent variable models of neural activity, in the course's earlier notation."),
  ],
  w063d6: [
    r("bishop", "Chapter 10, §10.1 to 10.4", "Approximate inference at length, including variational linear regression and the model comparison use."),
  ],

  // ---------- Week 64: Gaussian processes ----------
  w064d1: [
    r("gpml", "Chapter 2, §2.1 to 2.2", "Weight space to function space: the two views of the same regression, with the equations aligned.", "pp. 7 to 19"),
    s("bishop", "Chapter 6, §6.4.1 to 6.4.2", "Bishop's route from Bayesian linear regression to a Gaussian process."),
  ],
  w064d2: [
    r("gpml", "Chapter 4, §4.1 to 4.2", "Covariance functions: stationarity, smoothness, the Matérn family, and what each prior believes.", "pp. 79 to 104"),
  ],
  w064d3: [
    r("gpml", "Chapter 2, §2.3 to 2.5", "Gaussian process regression in practice: noise, the predictive distribution, and the cost of the Cholesky.", "pp. 19 to 32"),
  ],
  w064d4: [
    r("gpml", "Chapter 5, §5.1 to 5.4", "The marginal likelihood, its decomposition into fit and complexity, and hyperparameter learning.", "pp. 105 to 128"),
  ],
  w064d5: [
    r("murphy2", "the chapter on Bayesian optimisation", "Acquisition functions and the exploration trade-off, which is how a Gaussian process chooses the next experiment."),
    s("gpml", "Chapter 3, §3.1 to 3.4", "Gaussian process classification, for when the neural readout is a category.", "pp. 33 to 56"),
  ],
  w064d6: [
    r("gpml", "Chapters 2 and 5", "The two chapters that matter most: regression, then model selection by marginal likelihood.", "pp. 7 to 32 and 105 to 128"),
  ],

  // ---------- Week 65: sequential models ----------
  w065d1: [
    r("bishop", "Chapter 13, §13.1 to 13.2.2", "Markov models, hidden Markov models, and the forward-backward algorithm derived."),
    s("barber", "Chapter 23, the sections on hidden Markov models", "The same algorithms with the message-passing view made explicit."),
  ],
  w065d2: [
    r("bishop", "Chapter 13, §13.2.1 and §13.2.5", "Baum-Welch as EM for an HMM, then the Viterbi path, and what each is for."),
    s("murphy2", "the chapter on hidden Markov models", "Model selection and the practical business of initialisation and label switching."),
  ],
  w065d3: [
    r("sarkka", "Chapter 4, §4.1 to 4.3", "The Kalman filter derived from the Bayesian filtering equations, not pulled out of a hat."),
    s("bishop", "Chapter 13, §13.3.1", "The same filter as inference in a linear dynamical system."),
  ],
  w065d4: [
    r("sarkka", "Chapter 8, §8.1 to 8.3", "The Rauch-Tung-Striebel smoother, and why smoothing beats filtering when you are not in real time."),
    s("bishop", "Chapter 13, §13.3.2", "Learning a linear dynamical system by EM."),
  ],
  w065d5: [
    r("sarkka", "Chapter 7, §7.1 to 7.4", "Particle filtering, for the nonlinear and switching models that real behaviour needs."),
    s("murphy2", "the chapters on state-space models", "Switching and nonlinear state-space models as they are used on neural and behavioural data."),
  ],
  w065d6: [
    r("bishop", "Chapter 13, all of it", "Sequential data whole: HMMs and linear dynamical systems in one notation, with the extensions sketched."),
  ],
  w067d1: [
    r("shalev", "Chapters 2 and 3", "The PAC definition built up from the finite-class case, in the book written for exactly this week."),
    s("mohri", "Chapter 2, the PAC learning framework", "The same definition stated more tersely, with the sample-complexity bounds alongside."),
  ],
  w067d2: [
    r("shalev", "Chapter 6", "The VC dimension, shattering and the fundamental theorem of statistical learning."),
    s("mohri", "Chapter 3, §3.3 on growth functions and VC dimension", "Sauer's lemma and the growth-function bound, with worked VC dimensions."),
  ],
  w067d3: [
    r("mohri", "Chapter 3, §3.1 on Rademacher complexity, and Chapter 5 on margin bounds", "Rademacher complexity defined and then used, which is the clearest route to the margin bound."),
    s("shalev", "Chapter 26", "Rademacher complexity as a technique, with the contraction lemma you need to apply it to losses."),
  ],
  w067d4: [
    r("prince", "Chapter 8, the double-descent section", "The curve, the interpolation threshold and the modern reading of capacity, with good figures."),
    s("bishopddl", "Chapter 9, the discussion of double descent", "The same phenomenon placed inside a chapter on regularisation, which is where today's ridge result belongs."),
  ],
  w067d5: [
    r("prince", "Chapter 20", "Why overparameterised networks generalise: implicit regularisation, the loss landscape and what is still open."),
    s("esl", "Chapter 18, §18.1 to 18.3", "The classical treatment of p much larger than n, written before benign overfitting had a name."),
  ],
  w067d6: [
    r("shalev", "Chapter 7 and the summary of Part I", "Non-uniform learnability and the structural risk minimisation that sits behind model selection."),
  ],
};
