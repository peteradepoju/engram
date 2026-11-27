import { type ReadingMap, r, s } from "./types";

// Part 2, Weeks 28 to 52: brains. The biology survey texts are cited by chapter title
// rather than number, because Kandel, Purves and the rest renumber between editions;
// the computational texts are cited by section, which does not move.

export const PART2: ReadingMap = {
  // ---------- Week 28: the brain, measured ----------
  w028d1: [
    r("luo", "the introductory chapter, the sections on levels of organisation", "The same ladder of scales the lesson walks up, with the experimental methods attached to each rung."),
    s("churchland", "Chapter 2, §2.1 to 2.3", "Why a choice of scale is a choice of theory."),
  ],
  w028d2: [
    r("purves", "the chapters on the organisation of the nervous system and the atlas appendix", "A guided tour of areas, layers and pathways, with the figures to come back to all year."),
  ],
  w028d3: [
    r("kandel", "the chapters on nerve cells, glia and the anatomy of neurons", "What a cell type is, and how glia stopped being packing material."),
    s("luo", "the chapter on neuronal cell types and their diversity", "Cell types as modern transcriptomics defines them."),
  ],
  w028d4: [
    r("kass", "Chapter 1, §1.1 to 1.3", "What an electrode measures, what a spike sorter decides, and what is lost on the way."),
    s("sterratt", "Chapter 1, §1.1 to 1.3", "The modelling consequences of each measurement choice."),
  ],
  w028d5: [
    r("purves", "the chapter on studying the nervous system, the sections on imaging", "Calcium imaging, fMRI and EEG: what each signal is a proxy for, and its time and space resolution."),
    s("gazzaniga", "Chapter 3", "The same methods from the cognitive side, with their inferential limits spelled out."),
  ],
  w028d6: [
    r("luo", "the introductory chapters", "The first part of Luo in one sitting: the best modern overview of how neuroscience knows what it knows."),
  ],

  // ---------- Week 29: membranes ----------
  w029d1: [
    r("hille", "Chapter 1, the sections on selective permeability and the Nernst equation", "Ionic gradients and equilibrium potentials, from the standard reference."),
    s("dayan", "Chapter 5, §5.2", "The same quantities in the notation the rest of the course uses."),
  ],
  w029d2: [
    r("hille", "Chapter 1, the sections on the resting potential and the Goldman equation", "Why the resting potential is not any one ion's equilibrium potential."),
    s("nicholls", "the chapters on ion transport across cell membranes", "The experiments that pinned each term in the equation down."),
  ],
  w029d3: [
    r("koch", "Chapter 1, §1.1 to 1.3", "The membrane as a capacitor: time constant, input resistance and what they do to a recording."),
    s("dayan", "Chapter 5, §5.3", "Single-compartment models, written as one differential equation."),
  ],
  w029d4: [
    r("dayan", "Chapter 5, §5.8", "Synaptic conductances, driving force, and why inhibition can divide instead of subtract."),
    s("koch", "Chapter 4, §4.1 to 4.3", "Shunting inhibition analysed properly, including where the classic intuition fails."),
  ],
  w029d5: [
    r("hille", "the chapter on ion pumps and transporters", "What it costs to keep the gradients up, and the channel densities involved."),
    s("sterratt", "Chapter 2, §2.1 to 2.5", "A modeller's summary of everything in this week, with parameter values."),
  ],
  w029d6: [
    r("dayan", "Chapter 5, §5.1 to 5.4", "Neuroelectronics from the top: levels of modelling, membranes, single compartments, integrate-and-fire."),
  ],

  // ---------- Week 30: Hodgkin-Huxley ----------
  w030d1: [
    r("gerstner", "Chapter 2, §2.1 to 2.2", "The voltage clamp experiments and how the currents were separated, with the original data."),
    s("hille", "the chapter on the classic Hodgkin-Huxley analysis", "Hille's account of the 1952 papers, which is the clearest one in print."),
  ],
  w030d2: [
    r("gerstner", "Chapter 2, §2.2", "The gating variables, and the argument for n to the fourth power and m cubed h."),
    s("dayan", "Chapter 5, §5.5 to 5.6", "The same model with every parameter tabulated, ready to simulate."),
  ],
  w030d3: [
    r("izhikevich", "Chapter 2, §2.3 to 2.4", "Inactivation, recovery and the refractory period read off the model's variables."),
    s("gerstner", "Chapter 2, §2.3", "The threshold that is not a threshold, and what fires a spike instead."),
  ],
  w030d4: [
    r("sterratt", "Chapter 3, §3.1 to 3.4", "Simulating Hodgkin-Huxley: temperature, current overlap and the energy budget of a spike."),
  ],
  w030d5: [
    r("hille", "the chapter surveying voltage-gated channel families", "The channel zoo, and why many combinations give the same firing pattern."),
    s("sterratt", "Chapter 5, §5.1 to 5.5", "Models of the main active currents, and degeneracy as a modelling problem."),
  ],
  w030d6: [
    r("gerstner", "Chapter 2, all of it", "Ion channels and the Hodgkin-Huxley model whole. The deep read of the week."),
  ],

  // ---------- Week 31: simplified neurons ----------
  w031d1: [
    r("gerstner", "Chapter 4, §4.1 to 4.3", "Reducing four variables to two, then the phase plane of the reduced model."),
    s("izhikevich", "Chapter 5, §5.1 to 5.2", "The same reduction done systematically, with the fast and slow variables identified."),
  ],
  w031d2: [
    r("gerstner", "Chapter 5, §5.1 to 5.2", "The exponential integrate-and-fire model, and the measurement that justifies the exponential."),
  ],
  w031d3: [
    r("gerstner", "Chapter 6, §6.1 to 6.4", "Adaptation, the AdEx model, and the firing patterns it reproduces."),
    s("izhikevich", "Chapter 8, §8.1 to 8.2", "Simple models tuned to each firing class, with the bifurcation behind each one."),
  ],
  w031d4: [
    r("gerstner", "Chapter 8, §8.1 to 8.3", "Integrate-and-fire neurons driven by balanced noisy input, and the irregular firing that results."),
    s("dayan", "Chapter 5, §5.4", "The integrate-and-fire model's f-I curve, for comparison with the noisy case."),
  ],
  w031d5: [
    r("gerstner", "Chapter 11, §11.1 to 11.3", "How well simple models predict real spike times, and how that is measured fairly."),
    s("gerstner", "Chapter 10, §10.1 to 10.3", "Fitting a neuron model to data by maximum likelihood."),
  ],
  w031d6: [
    r("gerstner", "Chapters 5 and 6", "Nonlinear integrate-and-fire models and adaptation together: the working neuron model of modern computational neuroscience."),
  ],

  // ---------- Week 32: dendrites and axons ----------
  w032d1: [
    r("koch", "Chapter 2, §2.1 to 2.3", "The cable equation derived from the circuit, with the electrotonic length constant."),
    s("dayan", "Chapter 6, §6.3", "The same equation in a page and a half, with the propagating solutions."),
  ],
  w032d2: [
    r("koch", "Chapter 3, §3.1 to 3.4", "Finite cables, boundary conditions, branching and Rall's equivalent cylinder."),
  ],
  w032d3: [
    r("sterratt", "Chapter 4, §4.1 to 4.5", "Turning a morphology into compartments, choosing the number, and checking convergence."),
    s("dayan", "Chapter 6, §6.4", "Multi-compartment models in brief, with the coupling terms written out."),
  ],
  w032d4: [
    r("koch", "the chapters on dendritic nonlinearities and voltage-dependent events in dendrites", "Active dendrites: NMDA spikes, calcium plateaus, and the two-layer view of a neuron."),
    s("luo", "the chapter on dendritic integration", "The experimental evidence for dendritic computation, with the imaging."),
  ],
  w032d5: [
    r("koch", "Chapter 2, §2.4 to 2.5", "Propagation along an axon, conduction velocity, and the arithmetic of myelin."),
    s("purves", "the chapter on the action potential, the sections on propagation", "The same material with the clinical consequences of demyelination."),
  ],
  w032d6: [
    r("koch", "Chapters 2 and 3", "Linear cable theory and passive dendritic trees. Dense, and the foundation for every morphology model."),
  ],

  // ---------- Week 33: synapses ----------
  w033d1: [
    r("gerstner", "Chapter 3, §3.1 to 3.2", "Synaptic kinetics and receptor types, with the conductance waveforms you will simulate."),
    s("kandel", "the chapters on synaptic transmission and neurotransmitter receptors", "The biology: vesicles, release probability and the receptor families."),
  ],
  w033d2: [
    r("sterratt", "Chapter 7, §7.1 to 7.4", "Short-term depression and the Tsodyks-Markram model, derived and fitted."),
  ],
  w033d3: [
    r("sterratt", "Chapter 7, §7.5 to 7.6", "Facilitation, and the synapse read as a filter whose shape depends on rate."),
    s("dayan", "Chapter 5, §5.8", "Synaptic conductance models in the course's notation."),
  ],
  w033d4: [
    r("koch", "the chapter on synaptic input and dynamic synapses", "Short-term plasticity as computation: gain control, burst detection and temporal filtering."),
  ],
  w033d5: [
    r("kandel", "the chapters on neuromodulation and the modulation of synaptic transmission", "How acetylcholine, noradrenaline, serotonin and dopamine change what a circuit computes."),
    s("dayan", "Chapter 9, §9.4", "Neuromodulators as the signals that reinforcement learning theories need."),
  ],
  w033d6: [
    r("gerstner", "Chapter 3, all of it", "Dendrites and synapses whole, including the synaptic plasticity preview that Week 42 picks up."),
  ],

  // ---------- Week 34: neural coding I ----------
  w034d1: [
    r("kass", "Chapter 19, §19.1 to 19.3", "Point processes: the conditional intensity function, renewal models and the time-rescaling test."),
    s("dayan", "Chapter 1, §1.4", "Spike-train statistics, autocorrelation and the Fano factor, compactly."),
  ],
  w034d2: [
    r("gerstner", "Chapter 7, §7.1 to 7.4", "Variability of spike trains: Fano factors, coefficients of variation and what quenching means."),
  ],
  w034d3: [
    r("kass", "Chapter 12, §12.1 to 12.4", "Fitting curves to data with honest error bars, which is what a tuning curve is."),
    s("dayan", "Chapter 1, §1.3", "Tuning curves and selectivity, with the standard functional forms."),
  ],
  w034d4: [
    r("kass", "Chapter 17, the sections on covariance and correlation", "Measuring correlation when both variables are noisy counts, including the biases."),
    s("dayan", "Chapter 3, §3.3", "Why correlated variability changes what a population can encode."),
  ],
  w034d5: [
    r("rieke", "the chapters on counting and timing", "The case that spike timing carries information a rate code throws away."),
    s("dayan", "Chapter 1, §1.5", "The neural code stated as a question rather than an answer."),
  ],
  w034d6: [
    r("dayan", "Chapter 1, all of it", "Neural encoding I whole: the chapter every paper in Part 2 assumes you have read."),
  ],

  // ---------- Week 35: neural coding II ----------
  w035d1: [
    r("dayan", "Chapter 2, §2.1 to 2.4", "Reverse correlation, the spike-triggered average, and the whitening step natural stimuli force on you."),
  ],
  w035d2: [
    r("dayan", "Chapter 2, §2.5", "Static nonlinearities and complex cells: when one filter is not enough."),
    s("rieke", "the chapter on the structure of the neural code", "Spike-triggered covariance in its original information-theoretic setting."),
  ],
  w035d3: [
    r("kass", "Chapter 14, §14.1 to 14.5", "Generalised linear models: the Poisson GLM, link functions, and spike history terms."),
  ],
  w035d4: [
    r("kass", "Chapter 19, §19.4 to 19.6", "Goodness of fit for point process models: time rescaling, KS plots and bits per spike."),
    s("gerstner", "Chapter 11, §11.1 to 11.4", "Encoding and decoding with stochastic neuron models, and how predictions are scored."),
  ],
  w035d5: [
    r("prince", "Chapter 10, §10.1 to 10.5", "Convolutional networks, which is what a deep encoding model of visual cortex is made of.", "pp. 161 to 182"),
    s("dayan", "Chapter 2, §2.6", "Retinal and LGN receptive fields, the first layer any deep encoding model must match."),
  ],
  w035d6: [
    r("dayan", "Chapter 2, all of it", "Neural encoding II whole: reverse correlation through to visual receptive fields."),
  ],

  // ---------- Week 36: decoding ----------
  w036d1: [
    r("dayan", "Chapter 3, §3.1 to 3.3", "Discrimination and population decoding: vector averages, maximum likelihood and Bayesian decoders compared."),
  ],
  w036d2: [
    r("dayan", "Chapter 3, §3.3, the subsection on Fisher information", "The bound on any unbiased decoder, and how tuning curve width trades against population size."),
    s("makording", "the chapter on population codes", "The same bound derived with more hand-holding."),
  ],
  w036d3: [
    r("sarkka", "Chapter 4, §4.1 to 4.3", "The Kalman filter derived for linear Gaussian state-space models, which is the decoder of choice over time."),
    s("dayan", "Chapter 3, §3.4", "Spike-train decoding, the continuous-time version of the same problem."),
  ],
  w036d4: [
    r("esl", "Chapter 4, §4.3 to 4.4, and Chapter 12, §12.2 to 12.3", "Linear discriminants and support vector machines: the classifiers neural decoding papers actually use.", "pp. 106 to 135 and 417 to 438"),
  ],
  w036d5: [
    r("shadmehr", "the chapters on state estimation and internal models", "Closed-loop control with a noisy, delayed estimate: the problem a brain-computer interface really solves."),
  ],
  w036d6: [
    r("dayan", "Chapter 3, all of it", "Neural decoding whole. With Chapters 1 and 2 this is the core of classical neural coding."),
  ],

  // ---------- Week 37: real data ----------
  w037d1: [
    r("kass", "Chapter 2, §2.1 to 2.4", "Exploring a dataset before you model it: distributions, outliers and the plots that reveal them."),
  ],
  w037d2: [
    r("kass", "Chapter 15, §15.1 to 15.3", "Nonparametric regression and smoothing, which is what every calcium deconvolution pipeline is doing."),
    s("luo", "the chapter on methods for measuring neural activity, the sections on optical imaging", "What the fluorescence signal is, and how far it is from a spike."),
  ],
  w037d3: [
    r("kass", "Chapter 1, §1.1 to 1.3, and Chapter 17, the sections on classification", "Quality metrics as a statistical problem: what you are deciding when you accept a unit."),
  ],
  w037d4: [
    r("makording", "the chapters on psychometric functions and on lapses", "Fitting a psychometric curve, and what the lapse rate is actually modelling."),
    s("farrell", "the chapter on maximum likelihood estimation", "The fitting machinery, with the pitfalls of bounded parameters."),
  ],
  w037d5: [
    r("kass", "Chapter 13, the sections on random effects", "Nested data: why neurons within sessions within animals cannot be pooled naively."),
    s("gelman", "Chapter 5, §5.1 to 5.4", "Hierarchical models as the principled answer to that nesting.", "pp. 101 to 117"),
  ],
  w037d6: [
    r("kass", "Chapters 1 and 2", "Kass, Eden and Brown's opening chapters: the statistical attitude this course wants you to have towards data."),
  ],

  // ---------- Week 38: vision ----------
  w038d1: [
    r("wandell", "the chapter on the retinal representation", "Centre-surround receptive fields, ON and OFF pathways, and adaptation, with the psychophysics attached."),
    s("dayan", "Chapter 2, §2.6", "The retina and LGN as linear filters, in model form."),
  ],
  w038d2: [
    r("wandell", "the chapter on the cortical representation", "Orientation selectivity, cortical magnification and the columnar organisation of V1."),
    s("kandel", "the chapters on low-level and intermediate-level vision", "Hubel and Wiesel's experiments as the textbook tells them."),
  ],
  w038d3: [
    r("dayan", "Chapter 2, §2.5, and Chapter 7, §7.5", "Complex cells as a nonlinear pooling, then normalisation as a network computation."),
    s("koch", "the chapter on gain control and normalisation", "Divisive normalisation given a biophysical implementation."),
  ],
  w038d4: [
    r("wandell", "the chapter on motion and depth", "Space-time receptive fields, the motion energy model and the aperture problem."),
  ],
  w038d5: [
    r("luo", "the chapter on vision, the sections on the ventral pathway", "Selectivity and invariance along the ventral stream, with the lesion and recording evidence."),
    s("marr", "Chapter 1, §1.3", "Marr on what the visual system is for, which is still the question that organises the field."),
  ],
  w038d6: [
    r("wandell", "the chapters on the retinal and cortical representations", "The two central chapters of Foundations of Vision, read together."),
  ],

  // ---------- Week 39: other senses and efficient coding ----------
  w039d1: [
    r("purves", "the chapter on the auditory system", "The cochlea as a filter bank, the tonotopic map, and what the hair cells do."),
    s("kandel", "the chapters on the inner ear and auditory processing", "More depth on transduction and the auditory brainstem."),
  ],
  w039d2: [
    r("kandel", "the chapter on auditory processing, the sections on sound localisation", "Interaural time differences, the Jeffress model, and the coincidence detectors that implement it."),
  ],
  w039d3: [
    r("luo", "the chapter on olfaction", "Random expansion onto a large layer, then sparse coding: a circuit motif worth stealing."),
  ],
  w039d4: [
    r("dayan", "Chapter 4, §4.2 to 4.4", "Efficient coding in space: decorrelation, whitening, and why the surround appears."),
    s("rieke", "the chapter on efficient representation", "The same argument from measured natural scene statistics."),
  ],
  w039d5: [
    r("dayan", "Chapter 4, §4.4 to 4.5", "Efficient coding of natural sounds and images, with the sparse coding result."),
  ],
  w039d6: [
    r("dayan", "Chapter 4, §4.2 to 4.5", "The efficient coding half of the information theory chapter, read as one argument."),
  ],

  // ---------- Week 41: motor ----------
  w041d1: [
    r("shadmehr", "the chapters on reaching and movement trajectories", "Smoothness costs, minimum jerk, and the invariants of reaching."),
    s("purves", "the chapter on the motor cortex", "The anatomy the models are about."),
  ],
  w041d2: [
    r("shadmehr", "the chapter on signal-dependent noise and the speed-accuracy trade-off", "Fitts's law derived from noise that grows with motor command size."),
  ],
  w041d3: [
    r("shadmehr", "the chapters on state estimation and forward models", "Why you need to predict your own limb, and the Kalman filter that does it."),
    s("sarkka", "Chapter 4, §4.1 to 4.2", "The filter itself, if you want the derivation again."),
  ],
  w041d4: [
    r("shadmehr", "the chapter on optimal feedback control", "Costs, feedback gains and the minimum intervention principle."),
    s("sutton", "Chapter 3, §3.1 to 3.4", "The control problem stated in reinforcement learning terms, for contrast.", "pp. 47 to 62"),
  ],
  w041d5: [
    r("shadmehr", "the chapters on motor adaptation and learning", "Two-state models of adaptation, savings and the fast and slow processes."),
  ],
  w041d6: [
    r("shadmehr", "the chapters on optimal control and adaptation", "The computational core of motor neuroscience, read in one go."),
  ],

  // ---------- Week 42: plasticity ----------
  w042d1: [
    r("dayan", "Chapter 8, §8.1 to 8.2", "Hebbian rules, their instability, normalisation, and ocular dominance as the worked example."),
    s("gerstner", "Chapter 19, §19.1 to 19.2", "The same rules with the experimental protocols they came from."),
  ],
  w042d2: [
    r("gerstner", "Chapter 19, §19.2 to 19.3", "Spike-timing-dependent plasticity: the measured windows and the models that fit them."),
  ],
  w042d3: [
    r("dayan", "Chapter 8, §8.2", "The BCM rule, the sliding threshold, and the selectivity it produces."),
    s("gerstner", "Chapter 19, §19.3", "BCM as a rate-based limit of a spike-timing rule."),
  ],
  w042d4: [
    r("gerstner", "Chapter 19, §19.4", "Homeostatic plasticity and synaptic scaling, and why learning rules need them to stay stable."),
    s("kandel", "the chapter on the cellular basis of learning and memory", "The molecular machinery behind long-term potentiation and depression."),
  ],
  w042d5: [
    r("gerstner", "Chapter 21, §21.1 to 21.3", "Three-factor rules: eligibility traces plus a neuromodulatory signal, and what they can learn."),
    s("dayan", "Chapter 9, §9.4", "The same third factor read as a reward prediction error."),
  ],
  w042d6: [
    r("gerstner", "Chapters 19 and 20", "Synaptic plasticity and Hebbian models together: receptive field development from a learning rule."),
  ],

  // ---------- Week 43: memory and space ----------
  w043d1: [
    r("hippocampus", "the chapter on hippocampal neurophysiology and place cells", "Rate maps, spatial information and remapping, from the people who found them."),
    s("luo", "the chapter on learning and memory, the sections on the hippocampus", "A shorter, more current summary."),
  ],
  w043d2: [
    r("hippocampus", "the chapter on the entorhinal cortex and spatial representation", "Grid cells, modules and path integration."),
  ],
  w043d3: [
    r("dayan", "Chapter 7, §7.4 to 7.5", "Continuous attractors: the ring network, head direction, and how a bump is held and moved."),
    s("gerstner", "Chapter 17, §17.1 to 17.4", "Attractor memory in spiking networks, with capacity considered."),
  ],
  w043d4: [
    r("hippocampus", "the chapter on hippocampal network models and memory", "Pattern separation in the dentate gyrus and completion in CA3, as models and as data."),
    s("dayan", "Chapter 7, §7.7", "Simplified associative memory models, including the capacity calculation."),
  ],
  w043d5: [
    r("hippocampus", "the chapters on memory consolidation and replay", "Replay, systems consolidation, and the complementary learning systems argument."),
  ],
  w043d6: [
    r("dayan", "Chapter 7, all of it", "Network models whole: feedforward, recurrent, excitatory-inhibitory, stochastic and memory. The reference chapter for Weeks 43 to 46."),
  ],

  // ---------- Week 44: reward ----------
  w044d1: [
    r("dayan", "Chapter 9, §9.1 to 9.2", "Classical conditioning and the Rescorla-Wagner rule as a delta rule on predictions."),
    s("sutton", "Chapter 14, §14.1 to 14.2", "The same model from the reinforcement learning side, with its history.", "pp. 341 to 350"),
  ],
  w044d2: [
    r("sutton", "Chapter 6, §6.1 to 6.3, and Chapter 15, §15.1 to 15.4", "Temporal difference learning, then the dopamine reward prediction error hypothesis stated carefully.", "pp. 119 to 132 and 377 to 392"),
  ],
  w044d3: [
    r("sutton", "Chapter 2, §2.1 to 2.7", "Bandits, exploration, epsilon-greedy and upper confidence bounds: the choice rules you will fit to behaviour.", "pp. 25 to 44"),
  ],
  w044d4: [
    r("dayan", "Chapter 9, §9.3 to 9.4", "Actor-critic architectures mapped onto the basal ganglia, with the Go and NoGo pathways."),
    s("glimcher", "the chapters on the basal ganglia and reinforcement learning", "The anatomy and the recordings behind that mapping."),
  ],
  w044d5: [
    r("sutton", "Chapter 8, §8.1 to 8.4", "Model-based learning and planning, and the dyna architecture that mixes the two.", "pp. 159 to 176"),
    s("glimcher", "the chapters on valuation and risk", "Distributional and risk-sensitive value signals as measured in brains."),
  ],
  w044d6: [
    r("sutton", "Chapter 15, all of it", "Sutton and Barto's neuroscience chapter: the clearest single account of the reinforcement learning and dopamine story.", "pp. 377 to 408"),
  ],

  // ---------- Week 45: decisions ----------
  w045d1: [
    r("forstmann", "the chapters on the diffusion model and its parameters", "The diffusion model as a measurement instrument: which parameter maps onto which part of a decision."),
    s("farrell", "the chapter on choice response time models", "Fitting it, and the identifiability problems you will meet."),
  ],
  w045d2: [
    r("gazzaniga", "the chapter on decision making, the sections on perceptual decisions", "The LIP recordings in the random-dot task, and the accumulation they show."),
    s("glimcher", "the chapters on the neural basis of simple choice", "The same data read as evidence for a value or evidence accumulator."),
  ],
  w045d3: [
    r("gerstner", "Chapter 16, §16.1 to 16.4", "Competing populations: winner-take-all dynamics, and decisions as attractors."),
  ],
  w045d4: [
    r("forstmann", "the chapters on urgency and collapsing bounds", "Priors, urgency signals and time-varying thresholds, with the arguments for and against."),
  ],
  w045d5: [
    r("makording", "the chapters on confidence and metacognition", "Confidence as the posterior probability of being correct, and the alternatives."),
  ],
  w045d6: [
    r("gerstner", "Chapter 16, all of it", "Decision making in spiking network models, from the mean-field reduction to the data."),
  ],

  // ---------- Week 46: working memory and attention ----------
  w046d1: [
    r("gerstner", "Chapter 17, §17.1 to 17.3", "Persistent activity and bump attractors: how a network holds a continuous value."),
    s("dayan", "Chapter 7, §7.4", "The same network in rate form, with the stability condition."),
  ],
  w046d2: [
    r("gazzaniga", "the chapter on working memory and executive function", "Beyond persistent activity: dynamic coding and activity-silent accounts, with the evidence for each."),
  ],
  w046d3: [
    r("makording", "the chapters on resource models of working memory", "Capacity as a resource rather than a slot count, and how mixed selectivity changes the question."),
  ],
  w046d4: [
    r("gazzaniga", "the chapter on attention, the sections on neural mechanisms", "Attention as gain and as normalisation, with the single-unit and imaging evidence."),
    s("dayan", "Chapter 7, §7.5", "The normalisation circuit that implements it."),
  ],
  w046d5: [
    r("gazzaniga", "the chapter on cognitive control", "Prefrontal cortex and context: one network configured by task rules."),
    s("gerstner", "Chapter 17, §17.4", "Attractor networks that can be reconfigured, and the limits of that idea."),
  ],
  w046d6: [
    r("gerstner", "Chapter 17, all of it", "Memory and attractor dynamics whole, including capacity and the role of noise."),
  ],

  // ---------- Week 47: oscillations and brain states ----------
  w047d1: [
    r("buzsaki", "the chapter on the gamma rhythm", "Where gamma comes from: the excitatory-inhibitory loop and its time constants."),
    s("gerstner", "Chapter 13, §13.1 to 13.3", "Population dynamics that oscillate, derived from the continuity equation."),
  ],
  w047d2: [
    r("kass", "Chapter 18, §18.4 to 18.6", "Phase estimation, coherence and spike-field measures, including the bias from unequal spike counts."),
  ],
  w047d3: [
    r("buzsaki", "the chapter on oscillations and communication between regions", "Communication through coherence, stated as its proponents state it."),
  ],
  w047d4: [
    r("buzsaki", "the chapters on brain states and neuromodulation", "Arousal, state transitions, and the inverted-U relationship with performance."),
  ],
  w047d5: [
    r("buzsaki", "the chapter on sleep and the slow oscillation", "Up and down states, spindles, and what the sleeping cortex is doing."),
    s("hippocampus", "the chapter on sharp-wave ripples", "The replay events that ride on those rhythms."),
  ],
  w047d6: [
    r("buzsaki", "the chapters on the gamma rhythm and on cross-frequency coupling", "Buzsáki at length: opinionated, data-dense, and the best book on rhythms there is."),
  ],

  // ---------- Week 48: perception as inference ----------
  w048d1: [
    r("makording", "the chapters on signal detection theory", "Sensitivity and bias separated, with the receiver operating characteristic derived."),
    s("wasserman", "Chapter 12, §12.1 to 12.3", "The decision-theoretic frame behind it."),
  ],
  w048d2: [
    r("makording", "the chapters on Bayesian models of motion and of illusions", "Illusions as correct inference under a prior that does not match the stimulus."),
  ],
  w048d3: [
    r("makording", "the chapter on measuring the prior from behaviour", "Fitting an observer's prior, and what it takes to make that identifiable."),
  ],
  w048d4: [
    r("makording", "the chapter on probabilistic population codes", "How a population of neurons could carry a distribution rather than a point estimate."),
    s("dayan", "Chapter 3, §3.3", "The decoding view of the same population, for comparison."),
  ],
  w048d5: [
    r("dayan", "Chapter 10, §10.1 to 10.3", "Generative models, explaining away, and the recognition model that predictive coding implements."),
    s("makording", "the chapter on hierarchical inference", "Predictive coding as hierarchical Bayesian inference, with its predictions."),
  ],
  w048d6: [
    r("dayan", "Chapter 10, all of it", "Representational learning whole: density estimation, causal models, sparse coding and Boltzmann machines. The bridge to Part 3."),
  ],

  // ---------- Week 49: networks, language and maps ----------
  w049d1: [
    r("sporns", "Chapters 1 to 2", "Brain networks as graphs: degree, path length, clustering, and what small-world means precisely."),
  ],
  w049d2: [
    r("sporns", "Chapters 3 to 5", "Hubs, modules, rich clubs and functional connectivity, with the methodological warnings."),
  ],
  w049d3: [
    r("gazzaniga", "the chapter on language, the sections on comprehension", "Prediction in language processing, and surprisal as a measure of difficulty."),
  ],
  w049d4: [
    r("prince", "Chapter 12, §12.1 to 12.5", "Transformers and language models, so you know what is being correlated with brain activity.", "pp. 207 to 230"),
    s("goodfellow", "Chapter 12, §12.4", "Earlier distributed representations of language, for the history.", "pp. 456 to 473"),
  ],
  w049d5: [
    r("sutton", "Chapter 9, §9.1 to 9.5", "Value function approximation and state features, which is what a successor representation is.", "pp. 195 to 214"),
    s("hippocampus", "the chapter on cognitive maps", "The cognitive map tradition the successor representation formalises."),
  ],
  w049d6: [
    r("sporns", "Chapters 1 to 5", "The first half of Networks of the Brain: enough graph theory to read any connectomics paper."),
  ],

  // ---------- Week 50: modelling behaviour ----------
  w050d1: [
    r("farrell", "the chapters on building models and on parameter estimation", "The ten-rules workflow in textbook form: simulate, recover, then fit."),
  ],
  w050d2: [
    r("farrell", "the chapter on model falsification and simulation", "Checking a model by simulating it and looking for what it cannot produce."),
  ],
  w050d3: [
    r("farrell", "the chapters on hierarchical models and on group-level inference", "Comparing models across a group without averaging the differences away."),
    s("gelman", "Chapter 5, §5.1 to 5.5", "The hierarchical machinery, properly.", "pp. 101 to 123"),
  ],
  w050d4: [
    r("farrell", "the chapter on maximum likelihood estimation", "Likelihoods for response time models, and the numerical care they need."),
    s("forstmann", "the chapter on fitting accumulator models", "Practical fitting of the diffusion model, including starting values."),
  ],
  w050d5: [
    r("murphy1", "Chapter 29, the sections on hidden Markov models", "The GLM-HMM's two halves: a per-state GLM and a Markov chain over states."),
    s("sarkka", "Chapter 12, §12.1 to 12.2", "Parameter estimation in state-space models by expectation maximisation."),
  ],
  w050d6: [
    r("farrell", "the chapters on model comparison and on using models in science", "How to argue for a model, and what a modelling paper owes its reader."),
  ],

  // ---------- Week 51: Part 2 project ----------
  w051d1: [
    r("makording", "the chapters on psychometric functions and priors", "The observer model you are about to fit to eighteen mice."),
  ],
  w051d2: [
    r("farrell", "the chapter on sequential effects and history in choice data", "History terms: what they are, and why they are not nuisance parameters."),
  ],
  w051d3: [
    r("makording", "the chapter on learning and adapting priors", "A Bayesian observer with a changing prior, against the simple kernels that mimic it."),
  ],
  w051d4: [
    r("gelman", "Chapter 7, §7.1 to 7.4", "Predictive information criteria and cross-validation for model comparison, stated Bayesianly.", "pp. 165 to 180"),
  ],
  w051d5: [
    r("farrell", "the chapter on model comparison", "Controls: is the winning model winning for the right reason?"),
  ],
  w051d6: [
    r("kass", "Chapter 13, the sections on random and mixed effects", "Writing up a result that spans animals, with the variance attributed honestly."),
  ],

  // ---------- Week 52: Part 2 review and exam ----------
  w052d1: [
    s("dayan", "Chapter 5, and Chapter 6, §6.3 to 6.4", "Skim membranes, neuron models and cables; check you can write each equation down unprompted."),
  ],
  w052d2: [
    s("dayan", "Chapters 1 to 3", "Skim encoding and decoding. These three chapters are the spine of Part 2."),
  ],
  w052d3: [
    s("dayan", "Chapter 4, and Chapter 8", "Skim efficient coding and plasticity, then redo the Hebbian stability argument."),
  ],
  w052d4: [
    s("dayan", "Chapter 9, and Chapter 7, §7.4 to 7.7", "Skim reinforcement learning and attractor networks."),
  ],
  w052d5: [
    s("farrell", "the chapters on model comparison and on using models in science", "Skim, with Year 1 in view: this is the standard your own work is now held to."),
  ],
  w052d6: [
    s("churchland", "the afterword to the anniversary edition", "After the exam: twenty-five years of hindsight on the programme you have just spent a year joining."),
  ],
};
