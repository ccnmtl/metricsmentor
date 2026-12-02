import PropTypes from 'prop-types';
import { Katex } from '../../utils/katexComponent';
import { Table } from '../../Table';

const LN_EARNINGS = '\\widehat{\\ln(\\text{Earnings})}';

export const EarningsNoInteractionTable = () => (
    <Table
        tableClass="text-center"
        headers={[
            <Katex key="h1" tex={'\\text{Female}'} />,
            <Katex key="h2" tex={'\\ln(\\text{Earnings})'} />,
            '',
        ]}
        rows={[
            [
                {content: '0', isHeader: true},
                {content: <Katex tex={
                    '\\hat\\beta_0 + \\hat\\beta_2 \\text{Age}'} />},
                {content: <Katex tex={
                    `${LN_EARNINGS} = 9.849 + 0.028\\,\\text{Age}`} />},
            ],
            [
                {content: '1', isHeader: true},
                {content: <Katex tex={
                    '\\hat\\beta_0 + \\hat\\beta_1 + \\hat\\beta_2 '
                    + '\\text{Age}'} />},
                {content: <Katex tex={
                    `${LN_EARNINGS} = (9.849 - 0.330) + 0.028\\,\\text{Age}`
                    + ' = 9.519 + 0.028\\,\\text{Age}'} />},
            ],
        ]}
    />
);

export const EarningsWithInteractionTable = () => (
    <Table
        tableClass="text-center"
        headers={[
            <Katex key="h1" tex={'\\text{Female}'} />,
            <Katex key="h2" tex={'\\ln(\\text{Earnings})'} />,
            '',
        ]}
        rows={[
            [
                {content: '0', isHeader: true},
                {content: <Katex tex={
                    '\\hat\\beta_0 + \\hat\\beta_2 \\text{Age}'} />},
                {content: <Katex tex={
                    `${LN_EARNINGS} = 9.516 + 0.037\\,\\text{Age}`} />},
            ],
            [
                {content: '1', isHeader: true},
                {content: <Katex tex={
                    '(\\hat\\beta_0 + \\hat\\beta_1) + '
                    + '(\\hat\\beta_2 + \\hat\\beta_3) \\text{Age}'} />},
                {content: <Katex tex={
                    `${LN_EARNINGS} = (9.516 + 0.339) + `
                    + '(0.037 - 0.018)\\,\\text{Age} '
                    + '= 9.855 + 0.019\\,\\text{Age}'} />},
            ],
        ]}
    />
);

const MATH_SCORE = '\\widehat{\\text{MathScore}}';

export const MathScoreNoInteractionTable = () => (
    <Table
        tableClass="text-center"
        headers={[
            <Katex key="h1" tex={'\\text{OECD}'} />,
            <Katex key="h2" tex={'\\text{MathScore}'} />,
            '',
        ]}
        rows={[
            [
                {content: '0', isHeader: true},
                {content: <Katex tex={
                    '\\hat\\beta_0 + \\hat\\beta_2 \\text{STR}'} />},
                {content: <Katex tex={
                    `${MATH_SCORE} = 499.780 - 4.740\\,\\text{STR}`} />},
            ],
            [
                {content: '1', isHeader: true},
                {content: <Katex tex={
                    '\\hat\\beta_0 + \\hat\\beta_1 + \\hat\\beta_2 '
                    + '\\text{STR}'} />},
                {content: <Katex tex={
                    `${MATH_SCORE} = (499.780 + 43.494) - 4.740\\,\\text{STR}`
                    + ' = 543.274 - 4.740\\,\\text{STR}'} />},
            ],
        ]}
    />
);

export const MathScoreWithInteractionTable = () => (
    <Table
        tableClass="text-center"
        headers={[
            <Katex key="h1" tex={'\\text{OECD}'} />,
            <Katex key="h2" tex={'\\text{MathScore}'} />,
            '',
        ]}
        rows={[
            [
                {content: '0', isHeader: true},
                {content: <Katex tex={
                    '\\hat\\beta_0 + \\hat\\beta_2 \\text{STR}'} />},
                {content: <Katex tex={
                    `${MATH_SCORE} = 505.473 - 5.026\\,\\text{STR}`} />},
            ],
            [
                {content: '1', isHeader: true},
                {content: <Katex tex={
                    '(\\hat\\beta_0 + \\hat\\beta_1) + '
                    + '(\\hat\\beta_2 + \\hat\\beta_3) \\text{STR}'} />},
                {content: <Katex tex={
                    `${MATH_SCORE} = (505.473 + 24.590) + `
                    + '(-5.026 + 1.175)\\,\\text{STR} '
                    + '= 530.063 - 3.851\\,\\text{STR}'} />},
            ],
        ]}
    />
);

const SlopeFormula = ({ before, slope }) => (
    <>
        <Katex tex={before} />{' '}
        <Katex className="hi-val" tex={slope} />
        <Katex tex={'X_i'} />
    </>
);

SlopeFormula.propTypes = {
    before: PropTypes.string.isRequired,
    slope: PropTypes.string.isRequired,
};

// Learning segment: simulated D × X data.
export const DxXNoInteractionTable = () => (
    <>
        <p className="fw-bold mt-4">No-interaction-Table:</p>
        <Table
            tableClass="text-center"
            headers={[
                <Katex key="h1" tex={'D'} />,
                <Katex key="h2" tex={'\\hat{Y}'} />,
                '',
            ]}
            rows={[
                [
                    {content: '0', isHeader: true},
                    {content: <Katex tex={
                        '\\hat\\beta_0 + \\hat\\beta_2 X_i'} />},
                    {content: <SlopeFormula
                        before={'\\hat{Y} = 372.98 +'} slope="6.81" />},
                ],
                [
                    {content: '1', isHeader: true},
                    {content: <Katex tex={
                        '\\hat\\beta_0 + \\hat\\beta_1 '
                        + '+ \\hat\\beta_2 X_i'} />},
                    {content: <SlopeFormula
                        before={'\\hat{Y} = (372.98 + 34.27) + 6.81 X_i'
                            + ' = 407.25 +'}
                        slope="6.81" />},
                ],
            ]}
        />
    </>
);

export const DxXWithInteractionTable = () => (
    <>
        <p className="fw-bold mt-4">With-interaction-Table:</p>
        <Table
            tableClass="text-center"
            headers={[
                <Katex key="h1" tex={'D'} />,
                <Katex key="h2" tex={'\\hat{Y}'} />,
                '',
            ]}
            rows={[
                [
                    {content: '0', isHeader: true},
                    {content: <Katex tex={
                        '\\hat\\beta_0 + \\hat\\beta_2 X_i'} />},
                    {content: <SlopeFormula
                        before={'\\hat{Y} = 364.85 +'} slope="8.43" />},
                ],
                [
                    {content: '1', isHeader: true},
                    {content: <Katex tex={
                        '(\\hat\\beta_0 + \\hat\\beta_1) + '
                        + '(\\hat\\beta_2 + \\hat\\beta_3) X_i'} />},
                    {content: <SlopeFormula
                        before={'\\hat{Y} = (364.85 + 47.63) '
                            + '+ (8.43 - 2.63) X_i = 412.48 +'}
                        slope="5.80" />},
                ],
            ]}
        />
    </>
);
