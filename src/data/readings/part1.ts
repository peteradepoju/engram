import { type ReadingMap, r, s } from "./types";

// Part 1, Weeks 1 to 26: foundations. One chapter-sized reading a day, chosen to teach
// the same idea a second time in a different voice. Page ranges follow the edition named
// in the shelf; section numbers are the anchor.

export const PART1: ReadingMap = {
  // ---------- Week 1: what NeuroAI is ----------
  w001d1: [
    r("churchland", "Chapter 1, §1.1 to 1.3", "The case for studying brains and computation together, made before it was fashionable."),
    s("marr", "Chapter 1, §1.1", "Marr's opening pages on why a wiring diagram alone explains nothing."),
  ],
  w001d2: [
    r("marr", "Chapter 1, §1.2", "The three levels of analysis in Marr's own words, with the cash register example."),
    r("churchland", "Chapter 3, §3.1 to 3.2", "How levels of organisation in the brain map onto levels of explanation."),
  ],
  w001d3: [
    r("farrell", "Chapter 1, §1.1 to 1.4", "What a model is for, and why a verbal theory is not one. The frame for every paper you will read."),
  ],
  w001d4: [
    r("pdsh", "Chapter 1: IPython, beyond normal Python", "Magic commands, timing and debugging: the habits that make a notebook workable."),
    s("progit", "Chapters 1 and 2", "Git's object model, then the eight commands you will use daily.", "pp. 1 to 46"),
  ],
  w001d5: [
    r("gerstner", "Chapter 1, §1.1 to 1.3", "From a real cell to a formal neuron, with every simplification named."),
    s("prince", "Chapter 1", "What supervised learning is, so you can see what a perceptron is an instance of.", "pp. 1 to 14"),
  ],
  w001d6: [
    r("marr", "Chapter 1, all of it", "The whole opening chapter in one sitting. This is the deep read of the week and the course's intellectual charter."),
  ],

  // ---------- Week 2: NumPy ----------
  w002d1: [
    r("pdsh", "Chapter 2, Understanding data types in Python and The basics of NumPy arrays", "Why arrays beat lists, and what dtype and shape really mean."),
  ],
  w002d2: [
    r("pdsh", "Chapter 2, Fancy indexing and Boolean arrays and masks", "The two indexing styles that select trials and neurons, and when each copies."),
  ],
  w002d3: [
    r("pdsh", "Chapter 2, Computation on arrays: broadcasting", "The broadcasting rules stated once, properly, with the diagrams."),
    s("vmls", "Chapter 1, §1.1 to 1.2", "Vectors as the mathematical object behind the array.", "pp. 1 to 18"),
  ],
  w002d4: [
    r("pdsh", "Chapter 2, Aggregations: min, max and everything in between", "Axis arguments, where they go wrong, and the NaN-safe versions."),
  ],
  w002d5: [
    r("blitzstein", "Chapter 4, §4.1 to 4.3 and §4.8", "Expectation and the Poisson distribution: the maths under the spike train you simulated.", "pp. 137 to 156 and 174 to 180"),
    s("dayan", "Chapter 1, §1.2", "The Poisson spike train as neuroscientists use it, including its known failures."),
  ],
  w002d6: [
    r("pdsh", "Chapter 2, Structured data: NumPy's structured arrays, and Chapter 3 introduction", "Finish the NumPy chapter, then read the first pages of the pandas chapter as a bridge to Week 3."),
  ],

  // ---------- Week 3: plotting, pandas, reproducibility ----------
  w003d1: [
    r("pdsh", "Chapter 4, Simple line plots and Simple scatter plots", "Figure, axes and the two interfaces, so you stop guessing which call to use."),
  ],
  w003d2: [
    r("tufte", "Chapter 2, Graphical integrity", "The lie factor, and six ways a chart misleads without anyone lying."),
    s("healy", "Chapter 1, §1.1 to 1.4", "The same argument with modern examples and perceptual evidence."),
  ],
  w003d3: [
    r("pdsh", "Chapter 3, Introducing pandas objects and Data indexing and selection", "Index, Series and DataFrame: loc against iloc, settled once."),
  ],
  w003d4: [
    r("pdsh", "Chapter 3, Aggregation and grouping and Pivot tables", "Split-apply-combine, which is how every trial table you will meet gets summarised."),
  ],
  w003d5: [
    r("progit", "Chapter 3, §3.1 to 3.4", "Branching, merging and what a branch actually is: one of Git's rare genuinely elegant designs.", "pp. 47 to 76"),
  ],
  w003d6: [
    r("pdsh", "Chapter 3, Handling missing data, Hierarchical indexing and Combining datasets", "The rest of pandas. Read it once now and you will recognise the problems when they arrive."),
  ],

  // ---------- Week 4: vectors ----------
  w004d1: [
    r("vmls", "Chapter 1, §1.1 to 1.4", "Vectors, addition and scalar multiplication, with examples from real measurements.", "pp. 1 to 18"),
    s("mml", "Chapter 2, §2.1 to 2.2", "The same objects defined abstractly, as elements of a vector space.", "pp. 17 to 24"),
  ],
  w004d2: [
    r("vmls", "Chapter 1, §1.4, and Chapter 3, §3.1 to 3.4", "Inner products, norms, distance and angle: the four quantities you will use every week after this.", "pp. 14 to 18 and 45 to 60"),
    s("mml", "Chapter 3, §3.1 to 3.3", "Inner products as a choice, not a given, and what changes when you choose another."),
  ],
  w004d3: [
    r("dayan", "Chapter 1, §1.3 to 1.4", "Tuning curves and the linear filter, written as the dot products they are."),
  ],
  w004d4: [
    r("mml", "Chapter 2, §2.4 to 2.6", "Linear independence, basis and dimension, proved rather than asserted.", "pp. 44 to 59"),
    s("vmls", "Chapter 5, §5.1 to 5.4", "The same ideas with least squares already in view.", "pp. 89 to 104"),
  ],
  w004d5: [
    r("mml", "Chapter 3, §3.5 to 3.8", "Orthogonal bases, projections and rotations, with the projection formula derived.", "pp. 85 to 97"),
    s("strang", "Chapter 4, §4.1 to 4.2", "Strang's geometric reading of projection and the four subspaces."),
  ],
  w004d6: [
    r("vmls", "Chapters 1 to 3, all of them", "Consolidate the week: Boyd and Vandenberghe's first three chapters are exactly Week 4 in book form.", "pp. 1 to 68"),
  ],

  // ---------- Week 5: matrices ----------
  w005d1: [
    r("mml", "Chapter 2, §2.7 to 2.8", "Linear mappings, matrix representation and change of basis: the right way to read a weight matrix.", "pp. 60 to 76"),
  ],
  w005d2: [
    r("vmls", "Chapter 10, §10.1 to 10.4", "Matrix multiplication as composition, with the cost of each form counted.", "pp. 177 to 194"),
    s("strang", "Chapter 2, §2.1 to 2.4", "Four ways to read a matrix product. Worth knowing all four."),
  ],
  w005d3: [
    r("strang", "Chapter 2, §2.5 to 2.7, and Chapter 3, §3.1 to 3.3", "Elimination, inverses, rank and the nullspace: when a linear system has one answer, none, or many."),
    s("mml", "Chapter 2, §2.3", "Solving linear systems, including the general solution structure."),
  ],
  w005d4: [
    r("vmls", "Chapter 12, §12.1 to 12.3, and Chapter 13, §13.1 to 13.2", "Least squares from the normal equations to data fitting, in the notation you will keep using.", "pp. 213 to 232 and 245 to 258"),
    s("mml", "Chapter 9, §9.1 to 9.2", "Linear regression with maximum likelihood made explicit, ahead of Week 17."),
  ],
  w005d5: [
    r("esl", "Chapter 3, §3.1 to 3.2 and §3.4.1", "Linear regression and ridge regression, with the bias-variance consequence spelled out.", "pp. 43 to 68"),
    s("vmls", "Chapter 15, §15.3", "Regularised least squares, and why a penalty is a prior in disguise."),
  ],
  w005d6: [
    r("vmls", "Chapters 11 to 13", "Inverses, least squares and least squares data fitting: the engineering half of this week, consolidated.", "pp. 199 to 262"),
  ],

  // ---------- Week 6: eigenvalues ----------
  w006d1: [
    r("strang", "Chapter 6, §6.1", "Eigenvalues and eigenvectors introduced through what repeated multiplication does."),
    s("mml", "Chapter 4, §4.1 to 4.2", "Determinant and trace first, as the invariants the characteristic polynomial is built from.", "pp. 99 to 108"),
  ],
  w006d2: [
    r("mml", "Chapter 4, §4.2 to 4.3", "The characteristic polynomial, eigenspaces and algebraic against geometric multiplicity.", "pp. 103 to 115"),
  ],
  w006d3: [
    r("strang", "Chapter 6, §6.2", "Diagonalisation, matrix powers and what fails when eigenvectors run out."),
    s("mml", "Chapter 4, §4.4", "Eigendecomposition and diagonalisation stated as a theorem with conditions.", "pp. 115 to 119"),
  ],
  w006d4: [
    r("strogatz", "Chapter 5, §5.1 to 5.3", "Linear systems in two dimensions: saddles, nodes, spirals, and the classification you will use all year."),
    s("ermentrout", "Chapter 2, §2.1 to 2.2", "The same classification, written for neural models."),
  ],
  w006d5: [
    r("strang", "Chapter 6, §6.4 to 6.5", "The spectral theorem for symmetric matrices, and positive definiteness as an energy condition."),
    s("mml", "Chapter 4, §4.3, and Chapter 6, §6.4.1", "Symmetric positive definite matrices, then covariance as an example of one.", "pp. 110 to 115"),
  ],
  w006d6: [
    r("mml", "Chapter 4, all of it", "Matrix decompositions end to end: determinant, eigen, Cholesky, and a first look at the SVD before Week 7.", "pp. 98 to 138"),
  ],

  // ---------- Week 7: SVD and PCA ----------
  w007d1: [
    r("mml", "Chapter 4, §4.5", "The singular value decomposition constructed and proved, with the geometry drawn.", "pp. 119 to 129"),
    s("strang", "Chapter 7, §7.1 to 7.2", "Strang's route to the SVD through the four subspaces."),
  ],
  w007d2: [
    r("mml", "Chapter 4, §4.6", "Matrix approximation by truncated SVD, with the Eckart-Young result.", "pp. 129 to 134"),
    s("vmls", "Chapter 14, §14.1 to 14.2", "Low rank structure seen as least squares with constraints.", "pp. 263 to 276"),
  ],
  w007d3: [
    r("mml", "Chapter 10, §10.1 to 10.4", "PCA derived twice, as maximum variance and as minimum reconstruction error.", "pp. 317 to 336"),
    s("bishop", "Chapter 12, §12.1", "Bishop's derivation, with the Lagrange multiplier step done properly."),
  ],
  w007d4: [
    r("dayan", "Chapter 10, §10.1 to 10.2", "Principal components as a model of representational learning, not just a tool."),
    s("esl", "Chapter 14, §14.5.1", "PCA among the other unsupervised methods it is usually confused with.", "pp. 534 to 541"),
  ],
  w007d5: [
    r("esl", "Chapter 7, §7.10", "Cross-validation done correctly, which is how you choose a dimension count honestly.", "pp. 241 to 249"),
    s("mml", "Chapter 10, §10.6 to 10.7", "Probabilistic PCA, which gives dimensionality a likelihood and so a principled answer.", "pp. 341 to 346"),
  ],
  w007d6: [
    r("mml", "Chapter 10, all of it", "The whole PCA chapter, including the probabilistic view that Week 61 returns to.", "pp. 317 to 347"),
  ],

  // ---------- Week 8: derivatives and backpropagation ----------
  w008d1: [
    r("strangcalc", "Chapter 2, §2.1 to 2.3", "The derivative built from the difference quotient, with the limit taken slowly."),
    s("mml", "Chapter 5, §5.1", "Differentiation of univariate functions, stated compactly.", "pp. 139 to 143"),
  ],
  w008d2: [
    r("strangcalc", "Chapter 2, §2.4 to 2.5, and Chapter 6, §6.2 to 6.4", "Product and quotient rules, then the exponential and logarithm that every neural nonlinearity is made of."),
  ],
  w008d3: [
    r("strangcalc", "Chapter 4, §4.1", "The chain rule, derived and then used until it is automatic."),
    s("mml", "Chapter 5, §5.2", "Partial differentiation and the chain rule in several variables.", "pp. 143 to 148"),
  ],
  w008d4: [
    r("mml", "Chapter 5, §5.2 to 5.3", "Gradients of vector-valued functions, and the Jacobian as the right generalisation.", "pp. 143 to 152"),
    s("vmls", "Chapter 8, §8.1 to 8.2", "The linear approximation view: a gradient is the best local linear model.", "pp. 147 to 156"),
  ],
  w008d5: [
    r("mml", "Chapter 5, §5.6", "Backpropagation derived as the chain rule on a computation graph, with automatic differentiation named.", "pp. 159 to 164"),
    s("goodfellow", "Chapter 6, §6.5 to 6.5.4", "The same algorithm in the deep learning idiom, with the table of operations.", "pp. 200 to 215"),
  ],
  w008d6: [
    r("mml", "Chapter 5, §5.1 to 5.6", "The vector calculus chapter up to backpropagation, read as one argument.", "pp. 139 to 164"),
  ],

  // ---------- Week 9: Taylor, Jacobians, Hessians ----------
  w009d1: [
    r("mml", "Chapter 5, §5.8", "Multivariate Taylor series, with the multi-index notation explained rather than assumed.", "pp. 166 to 170"),
    s("strangcalc", "Chapter 10, §10.4", "Taylor series in one variable, including the error term."),
  ],
  w009d2: [
    r("strogatz", "Chapter 6, §6.3", "Linearisation about a fixed point, and the Jacobian that results."),
    s("mml", "Chapter 5, §5.3", "The Jacobian as a local linear map, with determinants as volume change.", "pp. 148 to 152"),
  ],
  w009d3: [
    r("strogatz", "Chapter 6, §6.1 to 6.4", "Phase plane, fixed points, stability and the cases where linearisation fails."),
    s("ermentrout", "Chapter 3, §3.1 to 3.3", "Two-dimensional neural systems analysed exactly this way."),
  ],
  w009d4: [
    r("mml", "Chapter 7, §7.1 to 7.1.1", "Gradients, Hessians and the second-order conditions for a minimum.", "pp. 225 to 233"),
    s("goodfellow", "Chapter 4, §4.3 to 4.3.1", "Curvature, conditioning and saddle points as deep learning meets them.", "pp. 82 to 94"),
  ],
  w009d5: [
    r("mml", "Chapter 5, §5.4 to 5.5", "Gradients of matrices and the useful identities, derived rather than tabulated.", "pp. 152 to 159"),
  ],
  w009d6: [
    r("mml", "Chapter 5, all of it", "The whole vector calculus chapter, now including Taylor and matrix gradients.", "pp. 139 to 171"),
  ],

  // ---------- Week 10: integrals, convolution, filters ----------
  w010d1: [
    r("strangcalc", "Chapter 5, §5.1 to 5.4", "The integral as accumulated change, and the fundamental theorem as the reason it works."),
  ],
  w010d2: [
    r("strogatz", "Chapter 2, §2.1 to 2.3", "First-order equations read geometrically, which is how to think about a leaky integrator."),
    s("gerstner", "Chapter 1, §1.3", "The membrane equation as the leaky integrate-and-fire model's one line of maths."),
  ],
  w010d3: [
    r("dayan", "Chapter 1, §1.4", "Spike trains smoothed by a kernel, with the trade-off between bias and variance shown in figures."),
    s("osgood", "Chapter 3, §3.1 to 3.2", "Convolution defined and then motivated, before any transform is taken."),
  ],
  w010d4: [
    r("dayan", "Chapter 2, §2.1 to 2.3", "The linear-nonlinear-Poisson cascade as the standard encoding model, with its fitting."),
    s("rieke", "Chapter 2, §2.1", "The same model from the information side, asking what the filter keeps."),
  ],
  w010d5: [
    r("goodfellow", "Chapter 9, §9.1 to 9.3", "Two-dimensional convolution, sparse interaction and parameter sharing, and the receptive field that results.", "pp. 326 to 345"),
    s("prince", "Chapter 10, §10.1 to 10.2", "The same with modern figures and the padding and stride arithmetic.", "pp. 161 to 172"),
  ],
  w010d6: [
    r("dayan", "Chapters 1 and 2", "Neural encoding in full: rates, filters, the LNP model and reverse correlation. The reference chapters for Part 2."),
  ],

  // ---------- Week 11: Fourier ----------
  w011d1: [
    r("osgood", "Chapter 1, §1.1 to 1.4", "Periodicity, sines and the complex exponential, built up before any transform appears."),
  ],
  w011d2: [
    r("osgood", "Chapter 1, §1.5 to 1.8", "Fourier series, the coefficients as inner products, and convergence worries addressed honestly."),
  ],
  w011d3: [
    r("osgood", "Chapter 6, §6.1 to 6.5", "Sampling, aliasing and the discrete Fourier transform, with the FFT's structure shown."),
    s("pdsh", "Chapter 2, Computation on NumPy arrays: universal functions", "A reminder of the vectorised style that makes an FFT pipeline readable."),
  ],
  w011d4: [
    r("kass", "Chapter 18, §18.1 to 18.3", "Spectral estimation for neural signals: tapers, resolution and the variance of a periodogram."),
    s("buzsaki", "Chapter 6", "What the peaks in a brain spectrum actually are, band by band."),
  ],
  w011d5: [
    r("osgood", "Chapter 3, §3.3 to 3.6", "The convolution theorem, and filtering understood as multiplication in frequency."),
  ],
  w011d6: [
    r("osgood", "Chapters 1 to 3", "The first third of EE261 in one go: series, transform, convolution. The best single account of the subject."),
  ],

  // ---------- Week 12: optimisation ----------
  w012d1: [
    r("mml", "Chapter 7, §7.1", "Optimisation stated as a problem, with stationarity, descent and step sizes.", "pp. 225 to 236"),
    s("nocedal", "Chapter 1, and Chapter 2, §2.1", "What distinguishes the problems that are easy from the ones that are not."),
  ],
  w012d2: [
    r("nocedal", "Chapter 3, §3.1 to 3.3", "Line search, Wolfe conditions and convergence rates: why a step size needs a rule, not a guess."),
    s("goodfellow", "Chapter 4, §4.3", "Gradient descent's failure modes in the shapes deep networks have.", "pp. 82 to 94"),
  ],
  w012d3: [
    r("boydcvx", "Chapter 2, §2.1 to 2.2, and Chapter 3, §3.1", "Convex sets, then convex functions and their first and second order characterisations.", "pp. 21 to 36 and 67 to 79"),
    s("mml", "Chapter 7, §7.3", "Convexity in the machine learning context, with the examples you will meet.", "pp. 236 to 246"),
  ],
  w012d4: [
    r("goodfellow", "Chapter 8, §8.1 to 8.3", "Why stochastic gradients work, how batch size trades noise against cost, and what minibatch sampling must satisfy.", "pp. 271 to 294"),
  ],
  w012d5: [
    r("gerstner", "Chapter 19, §19.1 to 19.3", "The perceptron and delta rules presented as gradient descent on an error, next to their biological readings."),
    s("dayan", "Chapter 8, §8.1 to 8.2", "Supervised learning rules for single neurons, in the notation Part 2 uses."),
  ],
  w012d6: [
    r("mml", "Chapter 7, all of it", "Continuous optimisation end to end: descent, constraints, convexity and duality.", "pp. 225 to 250"),
  ],

  // ---------- Week 13: advanced optimisation ----------
  w013d1: [
    r("goodfellow", "Chapter 8, §8.3.2 to 8.3.3", "Momentum and Nesterov momentum, with the physical analogy taken seriously.", "pp. 288 to 296"),
    s("nocedal", "Chapter 5, §5.1", "Conjugate gradients, the principled ancestor of momentum."),
  ],
  w013d2: [
    r("goodfellow", "Chapter 8, §8.5", "AdaGrad, RMSProp and Adam, with the caveat that no one method wins.", "pp. 302 to 309"),
    s("prince", "Chapter 6, §6.3 to 6.4", "The same optimisers with current practice and defaults.", "pp. 85 to 96"),
  ],
  w013d3: [
    r("mml", "Chapter 7, §7.2", "Constrained optimisation, the Lagrangian and the dual, derived in six pages.", "pp. 233 to 236"),
    s("boydcvx", "Chapter 5, §5.1 to 5.2", "Duality properly: the Lagrange dual function and weak and strong duality.", "pp. 215 to 232"),
  ],
  w013d4: [
    r("esl", "Chapter 3, §3.4.2 to 3.4.3", "The lasso, its geometry, and why the corner of the L1 ball gives exact zeros.", "pp. 68 to 79"),
    s("sparsity", "Chapter 2, §2.1 to 2.3", "The same from the book devoted to it, with soft thresholding derived.", "pp. 7 to 22"),
  ],
  w013d5: [
    r("goodfellow", "Chapter 7, §7.1 to 7.8", "Regularisation in practice: weight decay as a constraint, early stopping as regularisation, and dataset augmentation.", "pp. 221 to 251"),
  ],
  w013d6: [
    r("goodfellow", "Chapter 8, all of it", "The optimisation chapter whole, including initialisation and batch normalisation, which Part 4 will need.", "pp. 271 to 325"),
  ],

  // ---------- Week 15: probability ----------
  w015d1: [
    r("blitzstein", "Chapter 3, §3.1 to 3.4", "Random variables, distributions and the difference between a variable and its distribution."),
    s("mml", "Chapter 6, §6.1 to 6.2", "The same objects in machine learning notation, discrete and continuous together.", "pp. 172 to 186"),
  ],
  w015d2: [
    r("blitzstein", "Chapter 4, §4.1 to 4.5", "Expectation and variance from the definition, then the binomial and its moments."),
    s("nicholls", "the chapter on synaptic transmission, the sections on quantal release", "Katz's quantal analysis: a binomial distribution measured at a synapse."),
  ],
  w015d3: [
    r("blitzstein", "Chapter 4, §4.8, and Chapter 5, §5.5", "The Poisson distribution, its limit from the binomial, and the exponential waiting times that go with it."),
    s("gerstner", "Chapter 7, §7.1 to 7.4", "Where real spike trains depart from Poisson: refractoriness, renewal processes and the coefficient of variation."),
  ],
  w015d4: [
    r("blitzstein", "Chapter 5, §5.1 to 5.4, and Chapter 10, §10.3", "Continuous distributions, the Gaussian, and the central limit theorem that explains its reach."),
    s("mml", "Chapter 6, §6.5", "The Gaussian treated as the distribution whose algebra you need to know by heart.", "pp. 197 to 207"),
  ],
  w015d5: [
    r("wasserman", "Chapter 24, §24.1 to 24.2", "Simulation by inverse transform and rejection, stated as theorems you can implement."),
    s("goodfellow", "Chapter 7, §7.12", "Dropout read as a sampling procedure over subnetworks.", "pp. 251 to 257"),
  ],
  w015d6: [
    r("blitzstein", "Chapters 3 and 4", "Random variables and expectation in full. The best-written account of the week's material."),
  ],

  // ---------- Week 16: Bayes ----------
  w016d1: [
    r("blitzstein", "Chapter 2, §2.1 to 2.4, and Chapter 7, §7.1", "Conditioning, independence, and joint, marginal and conditional distributions in one place."),
    s("mml", "Chapter 6, §6.2 to 6.3", "The sum and product rules as the only two rules there are.", "pp. 178 to 192"),
  ],
  w016d2: [
    r("mackay", "Chapter 2, §2.1 to 2.3, and Chapter 3", "Bayes' rule, then inference done with it on three examples, each one a trap for the unwary.", "pp. 22 to 32 and 48 to 59"),
    s("blitzstein", "Chapter 2, §2.3 to 2.6", "Bayes' rule with the base rate fallacy worked out numerically."),
  ],
  w016d3: [
    r("makording", "Chapters 2 and 3", "Bayesian inference applied to perception: the generative model, the posterior, and what an observer reports."),
    r("makording", "Chapter 5", "Cue combination done properly, with the reliability weighting derived rather than asserted."),
  ],
  w016d4: [
    r("mml", "Chapter 6, §6.5 to 6.6", "The multivariate Gaussian: marginals, conditionals, products and the affine transformation rule.", "pp. 197 to 215"),
    s("bishop", "Chapter 2, §2.3 to 2.3.3", "Bishop's completing-the-square derivations, which are the ones to copy."),
  ],
  w016d5: [
    r("esl", "Chapter 4, §4.3", "Linear and quadratic discriminant analysis: Gaussian classes turned into decision boundaries.", "pp. 106 to 119"),
    s("mml", "Chapter 8, §8.3", "Decision theory as the step from a posterior to an action.", "pp. 262 to 268"),
  ],
  w016d6: [
    r("mml", "Chapter 6, all of it", "Probability and distributions end to end, including conjugacy and the exponential family that Week 19 needs.", "pp. 172 to 224"),
  ],

  // ---------- Week 17: estimation ----------
  w017d1: [
    r("wasserman", "Chapter 6, §6.1 to 6.3", "Point estimation, bias, variance and mean squared error, defined once and for all."),
    s("kass", "Chapter 7, §7.1 to 7.3", "The same ideas with neural examples and the sampling distribution drawn."),
  ],
  w017d2: [
    r("wasserman", "Chapter 9, §9.1 to 9.4", "Maximum likelihood, its consistency and its asymptotic normality."),
    s("kass", "Chapter 14, §14.1 to 14.3", "Generalised linear models fitted by maximum likelihood, which is the Poisson GLM of Week 35."),
  ],
  w017d3: [
    r("dayan", "Chapter 3, §3.2 to 3.3", "Fisher information and the Cramér-Rao bound in the population-coding setting they were made famous by."),
    s("wasserman", "Chapter 9, §9.7 to 9.9", "Fisher information stated generally, with the delta method."),
  ],
  w017d4: [
    r("murphy1", "Chapter 4, §4.5 to 4.6", "MAP estimation, conjugate priors and the sense in which a penalty is a prior.", "pp. 143 to 170"),
  ],
  w017d5: [
    r("esl", "Chapter 7, §7.1 to 7.3 and §7.10", "The bias-variance decomposition derived, then cross-validation done without cheating.", "pp. 219 to 228 and 241 to 249"),
  ],
  w017d6: [
    r("wasserman", "Chapters 6 and 9", "Estimation in full: the frequentist account you need before Week 19 gives you the Bayesian one."),
  ],

  // ---------- Week 18: testing ----------
  w018d1: [
    r("wasserman", "Chapter 10, §10.1 to 10.4", "The Neyman-Pearson frame, the Wald test, and what a p-value is and is not."),
    s("kass", "Chapter 10, §10.1 to 10.3", "The same with neural examples and a warning about significance as a goal."),
  ],
  w018d2: [
    r("wasserman", "Chapter 10, §10.5", "The permutation test: exact, assumption-light, and three lines of code."),
    s("efron", "Chapter 4, §4.1 to 4.3", "Fisherian inference, which is where the logic of the permutation test comes from.", "pp. 38 to 50"),
  ],
  w018d3: [
    r("efron", "Chapter 10, §10.1 to 10.3, and Chapter 11", "The bootstrap, then bootstrap confidence intervals and when the simple percentile version misleads.", "pp. 155 to 175 and 181 to 200"),
    s("wasserman", "Chapter 8", "A compact statement of the bootstrap with its asymptotic justification."),
  ],
  w018d4: [
    r("kass", "Chapter 10, the sections on power and sample size", "Power computed for designs that look like real experiments, not textbook ones."),
    s("farrell", "the chapter on parameter estimation, the sections on recovery", "Power seen as whether your design can recover a parameter at all."),
  ],
  w018d5: [
    r("efron", "Chapter 15, §15.1 to 15.4", "Large-scale testing, false discovery rates and empirical nulls: the honest way to run thousands of tests.", "pp. 271 to 290"),
  ],
  w018d6: [
    r("wasserman", "Chapters 8 and 10", "Bootstrap and testing together, which is most of what applied statistics consists of."),
  ],

  // ---------- Week 19: Bayesian inference in practice ----------
  w019d1: [
    r("gelman", "Chapter 2, §2.1 to 2.6", "Single-parameter models: beta-binomial and gamma-Poisson, with prior choice discussed like adults.", "pp. 29 to 48"),
  ],
  w019d2: [
    r("gelman", "Chapter 2, §2.7 to 2.9, and Chapter 6, §6.1 to 6.3", "Posterior summaries and predictive distributions, then model checking.", "pp. 48 to 60 and 141 to 153"),
    s("murphy1", "Chapter 4, §4.6.3", "Bayes factors and the Bayesian Occam's razor in brief.", "pp. 163 to 170"),
  ],
  w019d3: [
    r("mackay", "Chapter 29, §29.1 to 29.4", "Why sampling is hard, importance sampling, rejection sampling and Metropolis, in MacKay's unusually frank style.", "pp. 357 to 375"),
  ],
  w019d4: [
    r("mackay", "Chapter 29, §29.5 to 29.6", "Gibbs sampling and its failure modes when variables are correlated.", "pp. 370 to 380"),
    s("gelman", "Chapter 11, §11.1 to 11.5", "Gibbs and Metropolis as practitioners run them, with convergence diagnostics.", "pp. 275 to 296"),
  ],
  w019d5: [
    r("bishop", "Chapter 10, §10.1 to 10.2", "Variational inference derived from the evidence lower bound, then mean-field on a Gaussian mixture."),
    s("mackay", "Chapter 33, §33.1 to 33.3", "The variational free energy with the physics intuition attached.", "pp. 422 to 436"),
  ],
  w019d6: [
    r("mackay", "Chapter 29, all of it", "Monte Carlo methods whole, including slice sampling and exact sampling. The deep read of the week.", "pp. 357 to 396"),
  ],

  // ---------- Week 20: information theory ----------
  w020d1: [
    r("mackay", "Chapter 2, §2.4 to 2.5, and Chapter 4, §4.1 to 4.3", "Entropy introduced as the answer to a coding question, which is the only way it makes sense.", "pp. 32 to 37 and 67 to 78"),
    s("cover", "Chapter 2, §2.1 to 2.3", "Entropy, joint entropy and conditional entropy stated as the standard reference does."),
  ],
  w020d2: [
    r("cover", "Chapter 2, §2.4 to 2.8", "Mutual information, the chain rules, and the data processing inequality."),
    s("mackay", "Chapter 8", "Dependent random variables, with mutual information drawn as the overlap of two entropies.", "pp. 138 to 145"),
  ],
  w020d3: [
    r("dayan", "Chapter 4, §4.1 to 4.2", "Information in spike trains: the entropy of a spike train, and the bias of every estimator of it."),
    s("rieke", "the chapters on counting and timing", "The direct method for measuring information in spikes, by the people who invented it."),
  ],
  w020d4: [
    r("cover", "Chapter 2, §2.3, and Chapter 11, §11.1", "Relative entropy, its non-negativity, and why cross-entropy is the loss you have been using all along."),
    s("goodfellow", "Chapter 3, §3.13", "KL divergence and cross-entropy in two pages, with the asymmetry drawn.", "pp. 72 to 75"),
  ],
  w020d5: [
    r("dayan", "Chapter 4, §4.3 to 4.5", "Efficient coding: maximising information subject to constraints, applied to the retina and to natural images."),
    s("mackay", "Chapter 9, §9.1 to 9.6", "The noisy channel and its capacity, which is the constraint efficient coding is up against.", "pp. 146 to 159"),
  ],
  w020d6: [
    r("dayan", "Chapter 4, all of it", "Information theory for neuroscience in one chapter. Terse, and worth the effort."),
  ],

  // ---------- Week 21: differential equations ----------
  w021d1: [
    r("gerstner", "Chapter 1, §1.3", "The membrane equation and the leaky integrate-and-fire model, derived in three pages."),
    s("koch", "Chapter 1, §1.1 to 1.3", "The RC membrane treated as the electrical circuit it is."),
  ],
  w021d2: [
    r("koch", "Chapter 1, §1.4 to 1.5", "Impulse response, impedance and resonance: the membrane as a filter."),
    s("strogatz", "Chapter 2, §2.1 to 2.3", "Flows on a line, so you can read a one-dimensional equation without solving it."),
  ],
  w021d3: [
    r("strogatz", "Chapter 2, §2.8", "Euler, improved Euler and Runge-Kutta, with the error orders explained and a warning about stability."),
    s("sterratt", "Chapter 4, the sections on numerical integration", "What a simulator actually does with your model, and how time step choice bites."),
  ],
  w021d4: [
    r("strang", "Chapter 6, §6.3", "Systems of differential equations and the matrix exponential, through eigenvalues."),
    s("strogatz", "Chapter 5, §5.1 to 5.2", "The same systems read as phase portraits."),
  ],
  w021d5: [
    r("gerstner", "Chapter 1, §1.3, and Chapter 5, §5.1 to 5.2", "Integrate-and-fire neurons, their f-I curves, and the nonlinear versions that fit real cells."),
  ],
  w021d6: [
    r("strogatz", "Chapter 2, all of it", "One-dimensional flows in full, including bifurcations in outline, which Week 23 takes up."),
  ],

  // ---------- Week 22: phase planes ----------
  w022d1: [
    r("strogatz", "Chapter 2, §2.1 to 2.5", "Fixed points, stability, potentials and the vector field picture."),
    s("izhikevich", "Chapter 3, §3.1 to 3.3", "The same analysis done on a neuron's one-variable reduction."),
  ],
  w022d2: [
    r("strogatz", "Chapter 5, §5.1 to 5.3, and Chapter 6, §6.1 to 6.2", "Classification of linear systems, the trace-determinant plane, then nonlinear phase portraits."),
  ],
  w022d3: [
    r("strogatz", "Chapter 6, §6.3 to 6.4", "Linearisation, nullclines and the Jacobian at a fixed point."),
    s("dayan", "Chapter 7, §7.3 to 7.5", "Recurrent network models analysed with exactly these tools, including stabilised regimes."),
  ],
  w022d4: [
    r("izhikevich", "Chapter 4, §4.1 to 4.3", "The FitzHugh-Nagumo and reduced models in the phase plane, with excitability as a geometric property."),
    s("strogatz", "Chapter 7, §7.5", "Relaxation oscillations: the fast-slow structure that makes a spike."),
  ],
  w022d5: [
    r("dayan", "Chapter 7, §7.4 to 7.6", "Line attractors, integrators and memory as a property of network geometry."),
    s("izhikevich", "Chapter 7, §7.1 to 7.2", "Attractors and excitability classes, with the bifurcation names attached."),
  ],
  w022d6: [
    r("strogatz", "Chapter 6, all of it", "Two-dimensional flows whole: the chapter that pays for itself for the rest of Part 2."),
  ],

  // ---------- Week 23: bifurcations and chaos ----------
  w023d1: [
    r("strogatz", "Chapter 3, §3.1 to 3.6", "Saddle-node, transcritical and pitchfork bifurcations, with hysteresis worked through."),
    s("izhikevich", "Chapter 6, §6.1", "The same bifurcations as the routes a neuron takes into spiking."),
  ],
  w023d2: [
    r("strogatz", "Chapter 8, §8.1 to 8.3", "Hopf bifurcations, sub- and supercritical, and the limit cycles they create."),
    s("izhikevich", "Chapter 6, §6.2 to 6.3", "Hopf and saddle-node on an invariant circle, and what each predicts about firing rates."),
  ],
  w023d3: [
    r("strogatz", "Chapter 8, §8.6", "Coupled oscillators and phase locking, with the Kuramoto picture in outline."),
    s("izhikevich", "Chapter 10, §10.1 to 10.3", "Synchronisation of neural oscillators, weak coupling and phase response curves."),
  ],
  w023d4: [
    r("strogatz", "Chapter 10, §10.1 to 10.4", "The logistic map, period doubling and the Feigenbaum constants."),
  ],
  w023d5: [
    r("strogatz", "Chapter 9, §9.1 to 9.4", "The Lorenz system, strange attractors and Lyapunov exponents."),
    s("dayan", "Chapter 7, §7.6", "Chaotic and strongly recurrent network dynamics, and why they are useful rather than a bug."),
  ],
  w023d6: [
    r("strogatz", "Chapter 10, all of it", "One-dimensional maps in full, through to universality. The deep read of the week."),
  ],

  // ---------- Week 24: stochastic processes ----------
  w024d1: [
    r("wasserman", "Chapter 23, §23.1 to 23.2", "Random walks and Markov chains stated precisely, with the chain's long-run behaviour."),
    s("gardiner", "Chapter 1, §1.1 to 1.4", "Brownian motion and the Langevin equation, told historically."),
  ],
  w024d2: [
    r("wasserman", "Chapter 23, §23.2 to 23.3", "Transition matrices, stationary distributions and Poisson processes."),
    s("hille", "the chapter on single-channel recording and gating kinetics", "A real Markov chain: the conformational states of one ion channel."),
  ],
  w024d3: [
    r("forstmann", "the chapters on sequential sampling models", "The drift diffusion model as it is used to measure decisions, with its parameters interpreted."),
    s("gardiner", "Chapter 5, §5.1 to 5.2", "First passage times from the Fokker-Planck equation, which is where the bound crossing laws come from."),
  ],
  w024d4: [
    r("gerstner", "Chapter 8, §8.1 to 8.3", "The Ornstein-Uhlenbeck process as the membrane potential under a barrage of synaptic input."),
    s("gardiner", "Chapter 4, §4.1 to 4.3", "Itô calculus and stochastic differential equations, done carefully."),
  ],
  w024d5: [
    r("prince", "Chapter 18, §18.1 to 18.4", "Diffusion models: the forward noising process, the reverse process and the training objective.", "pp. 349 to 366"),
  ],
  w024d6: [
    r("gerstner", "Chapter 8, all of it", "Noisy input models whole, including the diffusion approximation and interval distributions."),
  ],

  // ---------- Week 25: Part 1 project ----------
  w025d1: [
    r("kandel", "the chapters on voluntary movement and the motor cortex", "What the cells you are about to analyse do, and what reaching asks of them."),
    s("kass", "Chapter 2, §2.1 to 2.3", "How to look at a new dataset before modelling it."),
  ],
  w025d2: [
    r("mml", "Chapter 10, §10.1 to 10.4", "PCA again, now as the tool you are using on a real population.", "pp. 317 to 336"),
  ],
  w025d3: [
    r("esl", "Chapter 7, §7.10 to 7.12", "Cross-validation, bootstrap and the honest estimation of how good a fit is.", "pp. 241 to 257"),
  ],
  w025d4: [
    r("strang", "Chapter 6, §6.3", "Fitting and reading a linear dynamical system: eigenvalues as rotation and decay."),
    s("sarkka", "Chapter 3, §3.1 to 3.2", "Linear state-space models, which is what you are fitting when you fit dx/dt = Mx."),
  ],
  w025d5: [
    r("farrell", "the chapter on model comparison", "Controls and alternative models: how to show that your result is not an artefact of the method."),
  ],
  w025d6: [
    r("farrell", "the chapter on using models in science", "What a modelling result is worth, and how to write it up so a reader can judge it."),
  ],

  // ---------- Week 26: Part 1 review and exam ----------
  w026d1: [
    s("vmls", "Chapters 1 to 3, and Chapters 11 to 13", "Skim the summaries and do the exercises you could not have done in Week 4.", "pp. 1 to 68 and 199 to 262"),
  ],
  w026d2: [
    s("mml", "Chapters 4 and 5", "Skim both chapters and work the exercises at the end of each.", "pp. 98 to 171"),
  ],
  w026d3: [
    s("osgood", "Chapters 1 to 3", "Skim the Fourier material, then re-derive the convolution theorem from memory."),
    s("mml", "Chapter 7", "Optimisation, skimmed, with attention to the parts that felt hard in Week 12.", "pp. 225 to 250"),
  ],
  w026d4: [
    s("mml", "Chapter 6", "Probability and distributions, skimmed as revision.", "pp. 172 to 224"),
    s("wasserman", "Chapters 6, 9 and 10", "Estimation and testing, skimmed, with the definitions checked rather than the proofs."),
  ],
  w026d5: [
    s("mackay", "Chapters 2, 4 and 8", "Entropy and mutual information, skimmed.", "pp. 22 to 46 and 138 to 145"),
    s("strogatz", "Chapters 2, 5 and 6", "Dynamics, skimmed: you should be able to sketch any phase portrait in the chapter summaries."),
  ],
  w026d6: [
    s("marr", "Chapter 1", "After the exam, read Marr's first chapter again. It reads differently now than it did in Week 1."),
  ],
};
