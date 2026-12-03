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
                    + 'regression tell you?',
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
};
