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
