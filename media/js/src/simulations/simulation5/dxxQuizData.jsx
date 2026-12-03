import { inlineKatex } from '../../utils/utils';

// Mini quiz questions for the D × X real datasets, keyed by dataset index.
// Question numbers 31+ keep these answers separate from the D1 × D2 mini
// quiz (1-5, 11-13) and takeaway (21-24) answers in the same submission.
export const DXX_QUIZ_DATA = {
    // Earnings vs. Age by Sex
    0: [
        {
            question: 'In the no-interaction model, are the female and male '
                + 'regressions positively or negatively sloped? That is, is '
                + 'the age effect on earnings positive or negative?',
            options: ['Positive', 'Negative', 'Uncertain'],
            correctAnswerIndex: 0,
            correctFeedback: 'Although this is a nonlinear regression (log '
                + 'earnings), the age effect is positive.',
            incorrectFeedback: {
                1: 'Check the age coefficient sign, does it align with this '
                    + 'answer?',
                2: 'We are certain because we do see the age coefficient.',
            },
            questionNumber: 31,
        },
        {
            question: 'Without the interaction term, what happens to the '
                + 'predicted earnings gap as age increases?',
            options: [
                'The gap narrows',
                'The gap widens',
                'The gap remains constant',
            ],
            correctAnswerIndex: 2,
            correctFeedback: 'That’s right! You can’t detect the slope '
                + 'difference without the interaction term; you only know the '
                + 'intercept difference. The regressions are parallel with '
                + 'slope 0.028.',
            incorrectFeedback: {
                0: 'Without the interaction term, you only know the intercept '
                    + 'difference. What do the slope coefficients for both '
                    + 'regressions tell you?',
                1: 'Compare the age coefficients for both groups. Consider '
                    + 'whether lines with those slopes move farther apart as '
                    + 'age increases.',
            },
            questionNumber: 32,
        },
        {
            question: <>
                With the interaction term, what happens to the predicted
                earnings gap between {inlineKatex('\\text{Female}=0')} and
                {' '}{inlineKatex('\\text{Female}=1')} as age increases?
            </>,
            options: ['The gap narrows', 'The gap widens', 'Uncertain'],
            correctAnswerIndex: 1,
            correctFeedback: <p className="mb-0">
                Yes, the coefficient of
                {' '}{inlineKatex('(\\text{Female} \\times \\text{Age})')} is
                the slope difference and it is negative.
                The {inlineKatex('\\text{Female}=0')} slope is 0.037, compared
                with 0.019 for {inlineKatex('\\text{Female}=1')}. Predicted log
                earnings therefore rise faster
                for {inlineKatex('\\text{Female}=0')}, and the gap widens as
                age increases.
            </p>,
            incorrectFeedback: {
                0: 'No! Look at the coefficient of the interaction, is it '
                    + 'negative or positive, and what does that tell you?',
                2: 'No! Look at the coefficient of the interaction, is it '
                    + 'negative or positive, and what does that tell you?',
            },
            questionNumber: 33,
        },
    ],
    // Math Score vs. Student-Teacher Ratio by OECD country membership
    1: [
        {
            question: 'Using the regression without the interaction term, is '
                + 'it possible to detect the slope difference between OECD '
                + 'countries and the other countries?',
            options: ['Yes', 'No', 'Uncertain'],
            correctAnswerIndex: 1,
            correctFeedback: 'Without the interaction term, there is no way '
                + 'to identify the slope difference.',
            incorrectFeedback: {
                0: 'Without the interaction term, you only know the intercept '
                    + 'difference. What do the slope coefficients for both '
                    + 'regressions tell you?',
                2: 'Without the interaction term, you only know the intercept '
                    + 'difference. What do the slope coefficients for both '
                    + 'regressions tell you?',
            },
            questionNumber: 41,
        },
        {
            question: 'In the with-interaction model, which group has the '
                + 'larger predicted drop in math score when the ratio '
                + 'increases by one student per teacher?',
            options: [
                'OECD countries',
                'Both groups have the same predicted drop',
                'Non-OECD countries',
            ],
            correctAnswerIndex: 2,
            correctFeedback: <p className="mb-0">
                The effect of {inlineKatex('\\text{STR}')} on
                {' '}{inlineKatex('\\text{MathScore}')} is negative, the
                predicted score falls by 5.026 points for non-OECD countries
                and 3.851 points for OECD countries. Therefore the drop is
                larger for non-OECD countries than for OECD countries.
            </p>,
            incorrectFeedback: {
                0: 'From the equation, which regression is declining faster, '
                    + 'OECD or non-OECD?',
                1: 'From the equation, which regression is declining faster, '
                    + 'OECD or non-OECD, or are they the same?',
            },
            questionNumber: 42,
        },
        {
            question: 'With the interaction term, is the math score gap '
                + 'between OECD countries and non-OECD countries narrowing or '
                + 'widening as student teacher ratio increases?',
            options: ['The gap widens', 'The gap narrows', 'Uncertain'],
            correctAnswerIndex: 0,
            correctFeedback: 'OECD intercept is higher, and both regressions '
                + 'are negatively sloped. Since the slope difference between '
                + 'OECD and non-OECD is positive, the non-OECD slope is '
                + 'steeper. Therefore, the gap must be widening.',
            incorrectFeedback: {
                1: 'Look at the intercepts, which regression is starting at a '
                    + 'higher point, and then look at the slope difference '
                    + 'between the two regressions.',
                2: 'Look at the intercepts, which regression is starting at a '
                    + 'higher point, and then look at the slope difference '
                    + 'between the two regressions.',
            },
            questionNumber: 43,
        },
    ],
};
