import PropTypes from 'prop-types';
import { Katex } from '../../utils/katexComponent';
import { Table } from '../../Table';

export const NoInteractionTable = () => (
    <>
        <h2>No-interaction:</h2>
        <h5>Mean values of <Katex tex={'Y'} /> and constant effect
            of <Katex tex={'D_1'} /> for all values
            of <Katex tex={'D_2'} />
        </h5>
        <Table
            headers={[
                <Katex key="h0"
                    tex={'\\text{Group}'} />,
                <Katex key="h1" tex={'D_1'} />,
                <Katex key="h2" tex={'D_2'} />,
                <Katex key="h3"
                    tex={'\\hat{Y}'} />,
                <Katex key="h4"
                    tex={'\\hat{Y} \\text{ value}'
                    } />,
                <Katex key="h5" tex={
                    '\\text{Effect of }' +
                    ' D_1: 0 \\to 1'
                } />,
            ]}
            rows={[
                [
                    {content: <Katex tex={'A'} />,
                        isHeader: true},
                    {content: <Katex tex={'0'} />},
                    {content: <Katex tex={'0'} />},
                    {content: <Katex
                        tex={'\\hat\\beta_0'} />},
                    {content: <Katex
                        tex={'400.28'} />},
                    {content: <Katex
                        tex={'-'} />},
                ],
                [
                    {content: <Katex tex={'B'} />,
                        isHeader: true},
                    {content: <Katex tex={'1'} />},
                    {content: <Katex tex={'0'} />},
                    {content: <Katex tex={
                        '\\hat\\beta_0 + \\hat\\beta_1'
                    } />},
                    {content: <Katex
                        tex={'433.71'} />},
                    {content: <Katex className="hi-val" tex={
                        '33.43\\,(=\\hat\\beta_1)'} />},
                ],
                [
                    {content: <Katex tex={'C'} />,
                        isHeader: true},
                    {content: <Katex tex={'0'} />},
                    {content: <Katex tex={'1'} />},
                    {content: <Katex tex={
                        '\\hat\\beta_0 + \\hat\\beta_2'
                    } />},
                    {content: <Katex
                        tex={'423.61'} />},
                    {content: <Katex
                        tex={'-'} />},
                ],
                [
                    {content: <Katex tex={'D'} />,
                        isHeader: true},
                    {content: <Katex tex={'1'} />},
                    {content: <Katex tex={'1'} />},
                    {content: <Katex tex={
                        '\\hat\\beta_0 + \\hat\\beta_1' +
                        ' + \\hat\\beta_2'
                    } />},
                    {content: <Katex
                        tex={'457.04'} />},
                    {content: <Katex className="hi-val" tex={
                        '33.43\\,(=\\hat\\beta_1)'} />},
                ],
            ]}
        />
    </>
);

export const WithInteractionTable = () => (
    <>
        <h2>With Interaction:</h2>
        <h5>Mean values of <Katex tex={'Y'} /> and varying effect
            of <Katex tex={'D_1'} /> across values
            of <Katex tex={'D_2'} />
        </h5>
        <Table
            headers={[
                <Katex key="h0"
                    tex={'\\text{Group}'} />,
                <Katex key="h1" tex={'D_1'} />,
                <Katex key="h2" tex={'D_2'} />,
                <Katex key="h3"
                    tex={'\\hat{Y}'} />,
                <Katex key="h4"
                    tex={'\\hat{Y} \\text{ value}'
                    } />,
                <Katex key="h5" tex={
                    '\\text{Effect of }' +
                    ' D_1: 0 \\to 1'
                } />,
            ]}
            rows={[
                [
                    {content: <Katex tex={'A'} />,
                        isHeader: true},
                    {content: <Katex tex={'0'} />},
                    {content: <Katex tex={'0'} />},
                    {content: <Katex
                        tex={'\\hat\\beta_0'} />},
                    {content: <Katex
                        tex={'402.50'} />},
                    {content: <Katex
                        tex={'-'} />},
                ],
                [
                    {content: <Katex tex={'B'} />,
                        isHeader: true},
                    {content: <Katex tex={'1'} />},
                    {content: <Katex tex={'0'} />},
                    {content: <Katex tex={
                        '\\hat\\beta_0 + \\hat\\beta_1'
                    } />},
                    {content: <Katex
                        tex={'431.80'} />},
                    {content: <Katex className="hi-val" tex={
                        '29.30\\,(=\\hat\\beta_1)'} />},
                ],
                [
                    {content: <Katex tex={'C'} />,
                        isHeader: true},
                    {content: <Katex tex={'0'} />},
                    {content: <Katex tex={'1'} />},
                    {content: <Katex tex={
                        '\\hat\\beta_0 + \\hat\\beta_2'
                    } />},
                    {content: <Katex
                        tex={'418.77'} />},
                    {content: <Katex
                        tex={'-'} />},
                ],
                [
                    {content: <Katex tex={'D'} />,
                        isHeader: true},
                    {content: <Katex tex={'1'} />},
                    {content: <Katex tex={'1'} />},
                    {content: <Katex tex={
                        '\\hat\\beta_0 + \\hat\\beta_1' +
                        ' + \\hat\\beta_2 + \\hat\\beta_3'
                    } />},
                    {content: <Katex
                        tex={'460.98'} />},
                    {content: <Katex className="hi-val" tex={
                        '42.21\\,(=\\hat\\beta_1' +
                        ' + \\hat\\beta_3)'} />},
                ],
            ]}
        />
    </>
);

export const DiDSetUpTable = () => (
    <>
        <Table
            headers={[
                <Katex key="h0"
                    tex={'\\text{Group}'} />,
                <Katex key="h1" tex={'D_1, D_2'} />,
                <Katex key="h2" tex={'\\hat{Y}'} />
            ]}
            rows={[
                [
                    {content: 'A: Control, Before'},
                    {content: <Katex tex={'0, 0'} />},
                    {content: <Katex tex={'\\hat\\beta_0'} />}
                ],
                [
                    {content: 'B: Control, After'},
                    {content: <Katex tex={'1, 0'} />},
                    {content: <Katex tex={'\\hat\\beta_0 + \\hat\\beta_1'} />}
                ],
                [
                    {content: 'C: Treated, Before'},
                    {content: <Katex tex={'0, 1'} />},
                    {content: <Katex tex={'\\hat\\beta_0 + \\hat\\beta_2'} />}
                ],
                [
                    {content: 'D: Treated, After'},
                    {content: <Katex tex={'1, 1'} />},
                    {content: <Katex tex={'\\hat\\beta_0 + \\hat\\beta_1 + ' +
                        '\\hat\\beta_2 + \\hat\\beta_3'} />}
                ],
            ]}
        />
    </>
);

export const WageNoInteractionTable = () => (
    <>
        <p className="fw-bold mt-4">
            No-interaction-Table of mean{' '}
            <Katex tex={'\\textit{Wage}'} /> values:
        </p>
        <div className="table-responsive">
            <Table
                tableClass="text-center"
                headers={[
                    'Group',
                    <span key={'h1'}>
                        <Katex tex={'South'} />,
                        <Katex tex={'Black'} />
                    </span>,
                    <Katex key="h2" tex={
                        '\\hat{\\textit{Wage}}'
                        + ' \\text{ value}'} />,
                    <span key={'h3'}>
                        Effect of
                        <Katex tex={
                            ' \\ \\textit{South}: 0 \\to 1'
                        } />
                    </span>,
                ]}
                rows={[
                    [
                        {content: 'A: Non-Black, Non-South',
                            isHeader: true},
                        {content: '0, 0'},
                        {content: '1020'},
                        {content: '\u2013'},
                    ],
                    [
                        {content: 'B: Non-Black, South',
                            isHeader: true},
                        {content: '1, 0'},
                        {content: '921'},
                        {content: <Katex tex={
                            '-99\\,(=\\hat\\beta_1)'} />},
                    ],
                    [
                        {content: 'C: Black, Non-South',
                            isHeader: true},
                        {content: '0, 1'},
                        {content: '798'},
                        {content: '\u2013'},
                    ],
                    [
                        {content: 'D: Black, South',
                            isHeader: true},
                        {content: '1, 1'},
                        {content: '699'},
                        {content: <Katex tex={
                            '-99\\,(=\\hat\\beta_1)'} />},
                    ],
                ]}
            />
        </div>
        <p className="fst-italic">We can only compare
            South to N-South, or Black to Non-Black</p>
    </>
);

// Placeholder for values hidden until the related quiz question is
// answered correctly.
const HIDDEN_VALUE = '?';

// `revealed` lists which values to show (see getRevealedValues
// in d1d2QuizData.jsx). Group B's wage value is always shown.
export const WageWithInteractionTable = ({ revealed }) => {
    const show = (key, value) =>
        revealed.includes(key) ? value : HIDDEN_VALUE;
    return <>
        <p className="fw-bold mt-4">
            With-interaction-Table of mean{' '}
            <Katex tex={'\\textit{Wage}'} /> values:
        </p>
        <div className="table-responsive">
            <Table
                tableClass="text-center"
                headers={[
                    'Group',
                    <span key={'h1'}>
                        <Katex tex={'South'} />,
                        <Katex tex={'Black'} />
                    </span>,
                    <Katex key="h2" tex={
                        '\\hat{\\textit{Wage}}'
                        + ' \\text{ value}'} />,
                    <span key={'h3'}>
                        Effect of
                        <Katex tex={
                            ' \\ \\textit{South}: 0 \\to 1'
                        } />
                    </span>,
                ]}
                rows={[
                    [
                        {content: 'A: Non-Black, Non-South',
                            isHeader: true},
                        {content: '0, 0'},
                        {content: show('nonBlackNonSouth', '1015')},
                        {content: '\u2013'},
                    ],
                    [
                        {content: 'B: Non-Black, South',
                            isHeader: true},
                        {content: '1, 0'},
                        {content: '932'},
                        {content: show('nonBlackNonSouth', <Katex tex={
                            '-83\\,(=\\hat\\beta_1)'} />)},
                    ],
                    [
                        {content: 'C: Black, Non-South',
                            isHeader: true},
                        {content: '0, 1'},
                        {content: show('blackNonSouth', '860')},
                        {content: '\u2013'},
                    ],
                    [
                        {content: 'D: Black, South',
                            isHeader: true},
                        {content: '1, 1'},
                        {content: show('blackSouth', '664')},
                        {content: show('blackSouth', <Katex tex={
                            '-196\\,(=\\hat\\beta_1 + \\hat\\beta_3)'} />)},
                    ],
                ]}
            />
        </div>
    </>;
};

WageWithInteractionTable.propTypes = {
    revealed: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export const QuizScoreNoInteractionTable = () => (
    <>
        <p className="fw-bold mt-4">
            No-interaction-Table of mean{' '}
            <Katex tex={'\\textit{quizScore}'} /> values:
        </p>
        <div className="table-responsive">
            <Table
                tableClass="text-center"
                headers={[
                    'Group',
                    <span key={'h1'}>
                        <Katex tex={'Post'} />,
                        <Katex tex={'Treatment'} />
                    </span>,
                    <Katex key="h2" tex={
                        '\\hat{\\textit{quizScore}}'
                        + ' \\text{ value}'} />,
                    <span key={'h3'}>
                        Effect of
                        <Katex tex={
                            ' \\ \\textit{Post}: 0 \\to 1'
                        } />
                    </span>,
                ]}
                rows={[
                    [
                        {content: 'A: Control, Before',
                            isHeader: true},
                        {content: '0, 0'},
                        {content: '4.29'},
                        {content: '\u2013'},
                    ],
                    [
                        {content: 'B: Control, After',
                            isHeader: true},
                        {content: '1, 0'},
                        {content: '5.40'},
                        {content: <Katex tex={
                            '1.11\\,(=\\hat\\beta_1)'} />},
                    ],
                    [
                        {content: 'C: Treatment, Before',
                            isHeader: true},
                        {content: '0, 1'},
                        {content: '4.11'},
                        {content: '\u2013'},
                    ],
                    [
                        {content: 'D: Treatment, After',
                            isHeader: true},
                        {content: '1, 1'},
                        {content: '5.22'},
                        {content: <Katex tex={
                            '1.11\\,(=\\hat\\beta_1)'} />},
                    ],
                ]}
            />
        </div>
    </>
);

export const QuizScoreWithInteractionTable = () => (
    <>
        <p className="fw-bold mt-4">
            With-interaction-Table of mean{' '}
            <Katex tex={'\\textit{quizScore}'} /> values:
        </p>
        <div className="table-responsive">
            <Table
                tableClass="text-center"
                headers={[
                    'Group',
                    <span key={'h1'}>
                        <Katex tex={'Post'} />,
                        <Katex tex={'Treatment'} />
                    </span>,
                    <Katex key="h2" tex={
                        '\\hat{\\textit{quizScore}}'
                        + ' \\text{ value}'} />,
                    <span key={'h3'}>
                        Effect of
                        <Katex tex={
                            ' \\ \\textit{Post}: 0 \\to 1'
                        } />
                    </span>,
                ]}
                rows={[
                    [
                        {content: 'A: Control, Before',
                            isHeader: true},
                        {content: '0, 0'},
                        {content: '4.55'},
                        {content: '\u2013'},
                    ],
                    [
                        {content: 'B: Control, After',
                            isHeader: true},
                        {content: '1, 0'},
                        {content: '5.15'},
                        {content: <Katex tex={
                            '0.60\\,(=\\hat\\beta_1)'} />},
                    ],
                    [
                        {content: 'C: Treatment, Before',
                            isHeader: true},
                        {content: '0, 1'},
                        {content: '3.85'},
                        {content: '\u2013'},
                    ],
                    [
                        {content: 'D: Treatment, After',
                            isHeader: true},
                        {content: '1, 1'},
                        {content: '5.49'},
                        {content: <Katex tex={
                            '1.64\\,(=\\hat\\beta_1 + \\hat\\beta_3)'} />},
                    ],
                ]}
            />
        </div>
    </>
);

export const DiDyValueTable = () => (
    <>
        <Table
            headers={[
                <Katex key="h0"
                    tex={'\\text{Group}'} />,
                <Katex key="h1" tex={'\\hat{Y}\\text{ value}'} />,
                <span key={'h2'}>
                    Group changes
                    <Katex tex={'\\text{before} ' +
                    '\\to \\text{after}'} />
                </span>
            ]}
            rows={[
                [
                    {content: 'A: Control, Before'},
                    {content: <Katex tex={'402.50'} />},
                    {content: <Katex tex={'-'} />}
                ],
                [
                    {content: 'B: Control, After'},
                    {content: <Katex tex={'431.80'} />},
                    {content: <Katex tex={'29.30\\,(=\\hat\\beta_1)'} />}
                ],
                [
                    {content: 'C: Treated, Before'},
                    {content: <Katex tex={'418.77'} />},
                    {content: <Katex tex={'-'} />}
                ],
                [
                    {content: 'D: Treated, After'},
                    {content: <Katex tex={'460.98'} />},
                    {content: <Katex tex={'42.21\\,(=\\hat\\beta_1 + ' +
                        '\\hat\\beta_3)'} />}
                ],
            ]}
        />
    </>
);
