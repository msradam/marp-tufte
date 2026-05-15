'use strict';

// Tufte's principle: use as little color as necessary.
// When color is required for categorical distinction, use muted earth tones.
// Tufte's own palette leans on ink-black, warm grays, and a single restrained red.

const CSCALE_LIGHT = [
  '#333333', // near-black (primary)
  '#b5312c', // Tufte red — used sparingly
  '#4a6fa5', // muted slate blue
  '#5a8a5a', // muted green
  '#8a6a3a', // warm brown
  '#6a4a8a', // muted purple
  '#4a8a8a', // muted teal
  '#8a8a3a', // muted olive
  '#555555', // mid gray
  '#7a3a3a', // dark rose
  '#3a5a7a', // dark slate
  '#6a7a3a', // muted yellow-green
];

const CSCALE_DARK = [
  '#cccccc', // near-white
  '#e07070', // muted red
  '#7a9fc5', // muted blue
  '#7ab07a', // muted green
  '#c5a07a', // warm tan
  '#9a7ac5', // muted purple
  '#7ac5c5', // muted teal
  '#c5c57a', // muted yellow
  '#aaaaaa', // mid gray
  '#c57a7a', // rose
  '#7aaac5', // slate
  '#aac57a', // yellow-green
];

function cScaleEntries(scale) {
  return Object.fromEntries(scale.map((v, i) => [`cScale${i}`, v]));
}

const light = {
  theme: 'base',
  themeVariables: {
    background:            '#fffff8',
    primaryColor:          '#f0f0ea',
    primaryTextColor:      '#111',
    primaryBorderColor:    '#ccc',
    secondaryColor:        '#f0f0ea',
    secondaryTextColor:    '#555',
    secondaryBorderColor:  '#ccc',
    tertiaryColor:         '#fffff8',
    tertiaryTextColor:     '#111',
    tertiaryBorderColor:   '#ccc',

    lineColor:             '#555',
    textColor:             '#111',
    mainBkg:               '#f0f0ea',
    nodeBkg:               '#f0f0ea',
    nodeBorder:            '#ccc',
    clusterBkg:            '#fffff8',
    clusterBorder:         '#ccc',
    defaultLinkColor:      '#333',
    titleColor:            '#111',
    edgeLabelBackground:   '#fffff8',
    labelBackground:       '#fffff8',
    labelColor:            '#111',

    fontFamily:            "Palatino, 'Palatino Linotype', 'Book Antiqua', Georgia, serif",
    fontSize:              '15px',

    actorBkg:              '#f0f0ea',
    actorBorder:           '#ccc',
    actorTextColor:        '#111',
    actorLineColor:        '#999',
    signalColor:           '#333',
    signalTextColor:       '#111',
    labelBoxBkgColor:      '#f0f0ea',
    labelBoxBorderColor:   '#ccc',
    labelTextColor:        '#111',
    loopTextColor:         '#111',
    noteBorderColor:       '#ccc',
    noteBkgColor:          '#f0f0ea',
    noteTextColor:         '#111',
    activationBorderColor: '#555',
    activationBkgColor:    '#f0f0ea',

    errorBkgColor:         '#feeced',
    errorTextColor:        '#b5312c',

    ...cScaleEntries(CSCALE_LIGHT),
  },
};

const dark = {
  theme: 'base',
  themeVariables: {
    background:            '#151515',
    primaryColor:          '#1e1e1e',
    primaryTextColor:      '#ddd',
    primaryBorderColor:    '#444',
    secondaryColor:        '#1e1e1e',
    secondaryTextColor:    '#aaa',
    secondaryBorderColor:  '#444',
    tertiaryColor:         '#151515',
    tertiaryTextColor:     '#ddd',
    tertiaryBorderColor:   '#444',

    lineColor:             '#aaa',
    textColor:             '#ddd',
    mainBkg:               '#1e1e1e',
    nodeBkg:               '#1e1e1e',
    nodeBorder:            '#444',
    clusterBkg:            '#151515',
    clusterBorder:         '#444',
    defaultLinkColor:      '#bbb',
    titleColor:            '#ddd',
    edgeLabelBackground:   '#1e1e1e',
    labelBackground:       '#1e1e1e',
    labelColor:            '#ddd',

    fontFamily:            "Palatino, 'Palatino Linotype', 'Book Antiqua', Georgia, serif",
    fontSize:              '15px',

    actorBkg:              '#1e1e1e',
    actorBorder:           '#444',
    actorTextColor:        '#ddd',
    actorLineColor:        '#666',
    signalColor:           '#bbb',
    signalTextColor:       '#ddd',
    labelBoxBkgColor:      '#1e1e1e',
    labelBoxBorderColor:   '#444',
    labelTextColor:        '#ddd',
    loopTextColor:         '#ddd',
    noteBorderColor:       '#444',
    noteBkgColor:          '#1e1e1e',
    noteTextColor:         '#ddd',
    activationBorderColor: '#888',
    activationBkgColor:    '#1e1e1e',

    errorBkgColor:         '#3a1515',
    errorTextColor:        '#e07070',

    ...cScaleEntries(CSCALE_DARK),
  },
};

module.exports = { light, dark };
