import PropTypes from 'prop-types';
import Plot from 'react-plotly.js';
import {
    MALE_AGE, MALE_LN_EARNINGS, FEMALE_AGE, FEMALE_LN_EARNINGS
} from './dxxEarningsData';
import {
    NON_OECD_STR, NON_OECD_MATH_SCORE, OECD_STR, OECD_MATH_SCORE
} from './dxxMathScoreData';

const COLOR_D0 = '#3399ff';
const COLOR_D1 = '#ff6633';

// Simulated D × X dataset: (X, Y) points for the D=0 and D=1 groups.
const D0_X = [
    4.4395244, 5.4609162, 3.7349388, 4.3131471, 4.554338, 5.3598138,
    5.4007715, 4.4441589, 5.4978505, 3.9321763, 4.3749607, 3.3133067,
    5.8781335, 5.8215811, 5.6886403, 5.5539177, 4.6940373, 3.7346036,
    6.207962, 4.5971152, 5.2533185, 4.9714532, 6.3686023, 3.4512472,
    5.4482098, 5.0530042, 5.9222675, 2.6908311, 6.0057385, 4.2907992,
    5.1813035, 5.3852804, 4.62934, 5.6443765, 4.7795134, 5.331782, 6.096839,
    5.4351815, 4.6740684, 5.9935039, 5.548397, 5.2387317, 6.5326106,
    4.7642996,
];
const D0_Y = [
    429.20445, 432.77048, 397.07595, 403.60923, 389.50024, 445.60116,
    422.59603, 390.79136, 415.19205, 410.96801, 384.35541, 391.21647,
    445.18032, 406.7905, 423.57083, 367.3586, 397.68453, 397.38395,
    427.05898, 404.43384, 401.65276, 386.76797, 419.72413, 396.75161,
    399.50905, 413.48205, 436.13695, 377.82968, 409.43501, 403.98528,
    414.66436, 413.27746, 402.19707, 396.35496, 425.12348, 383.85649,
    378.94196, 406.36572, 412.09924, 397.35768, 416.46999, 418.11107,
    427.83085, 401.4383,
];
const D1_X = [
    4.7698225, 6.5587083, 5.0705084, 5.1292877, 6.715065, 6.2240818,
    5.1106827, 6.7869131, 3.0333828, 5.7013559, 4.5272086, 4.7820251,
    3.9739956, 4.2711088, 5.837787, 5.1533731, 3.8618631, 6.2538149,
    5.4264642, 4.7049285, 5.8951257, 4.9380883, 4.619529, 4.305293,
    4.7920827, 7.168956, 3.8768914, 4.5333446, 5.7799651, 4.9166309,
    4.9571295, 4.774229, 6.5164706, 5.5846137, 5.1238542, 5.2159416,
    5.3796395, 4.4976765, 4.6667926, 3.9814246, 3.9282088, 5.3035286,
    7.0500847, 4.5089688, 4.3119914, 6.0255714, 4.715227, 3.7792823,
    4.8611086, 5.0057642, 6.1488076, 4.3720939, 6.3606524, 4.3997404,
    7.187333, 3.9735791,
];
const D1_Y = [
    416.34189, 438.46594, 429.41038, 457.80301, 477.54783, 447.05128,
    475.86414, 430.81121, 422.83305, 447.00737, 435.25208, 427.32909,
    440.582, 433.86857, 395.74554, 439.74227, 429.72901, 460.48619,
    406.86429, 436.12229, 449.57657, 459.94893, 456.46505, 425.78259,
    430.7435, 452.74522, 456.1605, 444.43657, 485.69519, 412.61586,
    426.16891, 445.21718, 424.97127, 470.66807, 463.85379, 436.55545,
    460.35343, 427.97422, 478.80155, 404.88664, 471.50213, 388.48975,
    454.47963, 437.20572, 434.39531, 464.03383, 439.34356, 474.54262,
    431.22391, 416.94087, 438.72175, 401.8316, 456.1391, 495.37907,
    487.87219, 409.36203,
];

const MODEL_ORDER = ['noInteraction', 'withInteraction'];

const MODEL_STYLES = {
    noInteraction: {
        title: 'No Interactions',
        lineName: 'No interaction',
        dash: 'dash',
    },
    withInteraction: {
        title: 'With Interactions',
        lineName: 'With interaction',
        dash: 'solid',
    },
};

// Each dataset has its points for the two groups (group 0 and group 1),
// axis titles, and per-model regression lines as [start, end] X and Y
// values. Group 0 is Line A, group 1 is Line B.
const DATASETS = {
    // Learning segment: simulated data.
    learning: {
        xTitle: 'X',
        yTitle: 'Mean of Y',
        groupLabels: ['D=0', 'D=1'],
        points: [{ x: D0_X, y: D0_Y }, { x: D1_X, y: D1_Y }],
        lines: {
            // Y = 372.98 + 34.27 D + 6.81 X
            noInteraction: [
                { x: [2.5, 7.5], y: [390.01, 424.06] },
                { x: [2.5, 7.5], y: [424.28, 458.33] },
            ],
            // Y = 364.85 + 47.63 D + 8.43 X - 2.63 (D × X)
            withInteraction: [
                { x: [2.5, 7.5], y: [385.93, 428.08] },
                { x: [2.5, 7.5], y: [426.98, 455.98] },
            ],
        },
    },
    // Real dataset: Earnings vs. Age by Sex.
    earnings: {
        xTitle: 'Age',
        yTitle: 'ln(Earnings)',
        groupLabels: ['Female=0', 'Female=1'],
        points: [
            { x: MALE_AGE, y: MALE_LN_EARNINGS },
            { x: FEMALE_AGE, y: FEMALE_LN_EARNINGS },
        ],
        lines: {
            // ln(Earnings) = 9.849 - 0.330 Female + 0.028 Age
            noInteraction: [
                { x: [19, 58], y: [10.381, 11.473] },
                { x: [19, 58], y: [10.051, 11.143] },
            ],
            // ln(Earnings) = 9.516 + 0.339 Female + 0.037 Age
            //     - 0.018 (Female × Age)
            withInteraction: [
                { x: [19, 58], y: [10.219, 11.662] },
                { x: [19, 58], y: [10.216, 10.957] },
            ],
        },
    },
    // Real dataset: Math Score vs. Student-Teacher Ratio by OECD membership.
    mathScore: {
        xTitle: 'STR',
        yTitle: 'MathScore',
        groupLabels: ['OECD=0', 'OECD=1'],
        points: [
            { x: NON_OECD_STR, y: NON_OECD_MATH_SCORE },
            { x: OECD_STR, y: OECD_MATH_SCORE },
        ],
        lines: {
            // MathScore = 499.780 + 43.494 OECD - 4.740 STR
            noInteraction: [
                { x: [8, 43], y: [461.860, 295.960] },
                { x: [8, 43], y: [505.354, 339.454] },
            ],
            // MathScore = 505.473 + 24.590 OECD - 5.026 STR
            //     + 1.175 (OECD × STR)
            withInteraction: [
                { x: [8, 43], y: [465.265, 289.355] },
                { x: [8, 43], y: [499.255, 364.470] },
            ],
        },
    },
};

const GROUP_COLORS = [COLOR_D0, COLOR_D1];

export const DxXGraph = ({ dataset, model }) => {
    const { xTitle, yTitle, groupLabels, points, lines } = DATASETS[dataset];
    const { title, lineName, dash } = MODEL_STYLES[model];

    const pointsTrace = (i) => ({
        ...points[i],
        name: groupLabels[i],
        type: 'scatter',
        mode: 'markers',
        marker: { color: GROUP_COLORS[i], size: 7 },
    });

    // The line's start and end points are not shown, only the line.
    const lineTrace = (i) => ({
        ...lines[model][i],
        name: `${lineName}, ${groupLabels[i]}`,
        type: 'scatter',
        mode: 'lines',
        line: { color: GROUP_COLORS[i], width: 3, dash },
    });

    const data = [pointsTrace(0), pointsTrace(1), lineTrace(0), lineTrace(1)];

    const layout = {
        title: { text: title, font: { size: 16 } },
        xaxis: {
            title: { text: xTitle },
            zeroline: false,
            automargin: true,
        },
        yaxis: {
            title: { text: yTitle },
            zeroline: false,
            automargin: true,
        },
        legend: {
            x: 0.5,
            xanchor: 'center',
            yref: 'container',
            y: 0,
            yanchor: 'bottom',
            orientation: 'h',
            font: { size: 11 },
        },
        margin: { t: 50, b: 110, l: 70, r: 40 },
        showlegend: true,
        paper_bgcolor: 'white',
        plot_bgcolor: 'white',
        hovermode: 'closest',
    };

    return (
        <Plot
            data={data}
            layout={layout}
            config={{ responsive: true }}
            style={{ width: '100%', height: '100%' }}
        />
    );
};

DxXGraph.propTypes = {
    dataset: PropTypes.oneOf(Object.keys(DATASETS)).isRequired,
    model: PropTypes.oneOf(MODEL_ORDER).isRequired,
};

// Stacks the graphs for the checked models, no-interaction on top.
export const DxXGraphs = ({ dataset, models }) => {
    const shown = MODEL_ORDER.filter(m => models[m]);

    if (shown.length === 0) {
        return (
            <div className="interaction-graphs__empty">
                Choose a dataset to begin
            </div>
        );
    }

    return (
        <div className={'interaction-graphs' +
            (shown.length > 1 ? ' interaction-graphs--multi' : '')}>
            {shown.map(m => (
                <div className="interaction-graphs__item"
                    key={`${dataset}-${m}-${shown.length}`}>
                    <DxXGraph dataset={dataset} model={m} />
                </div>
            ))}
        </div>
    );
};

DxXGraphs.propTypes = {
    dataset: PropTypes.oneOf(Object.keys(DATASETS)).isRequired,
    models: PropTypes.shape({
        noInteraction: PropTypes.bool,
        withInteraction: PropTypes.bool,
    }).isRequired,
};
