import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { TakeawayQuestion } from '../../TakeawayQuestion';
import { inlineKatex } from '../../utils/utils';

const DXX_MODEL = 'Y_i = \\beta_0 + \\beta_1 D_i + \\beta_2 X_i + '
    + '\\beta_3 (D_i\\mathord{\\times}X_i) + \\varepsilon_i';

const WAGE_EQUATION = '\\widehat{\\text{Wage}} = 2.00 + 1.50\\,\\text{Union} '
    + '+ 0.80\\,\\text{Educ} - 0.10\\,(\\text{Union} \\times \\text{Educ})';

const k = inlineKatex;
const b = (n) => inlineKatex(`\\beta_${n}`);

export const DxXTakeaway = ({
    submissionId, setStage, setProgress, progress, stage,
    showNextModule = true
}) => {
    const [visibleIndex, setVisibleIndex] = useState(0);

    const handleProgress = (val) => {
        setProgress(progress.map((x, i) => i === stage ? val : x));
    };

    // Question IDs 51-54
    const questions = [
        {
            questionId: 51,
            questionText: <>
                In the regression {k(DXX_MODEL)}, where {k('D')} is a dummy
                variable and {k('X')} is a continuous variable, what does the
                coefficient {b(3)} capture?
            </>,
            choices: [
                {
                    id: 'dxx-takeaway1-choice-A',
                    index: 'A',
                    text: <>
                        The difference in intercepts between
                        the {k('D = 1')} and {k('D = 0')} groups
                    </>,
                    isCorrect: false,
                    feedback: <>The intercept shift is {b(1)}.</>
                },
                {
                    id: 'dxx-takeaway1-choice-B',
                    index: 'B',
                    text: <>
                        The difference in slopes between the {k('D = 1')} and
                        {' '}{k('D = 0')} groups
                    </>,
                    isCorrect: true,
                    feedback: <>
                        The slope of {k('Y')} with respect to {k('X')} is
                        {' '}{k('\\beta_2 + \\beta_3 D')}: it
                        equals {b(2)} when {k('D = 0')} and
                        {' '}{k('\\beta_2 + \\beta_3')} when {k('D = 1')}.
                        {' '}{b(3)} is how much the {k('X')}-slope changes
                        when {k('D')} switches from 0 to 1.
                    </>
                },
                {
                    id: 'dxx-takeaway1-choice-C',
                    index: 'C',
                    text: <>
                        The slope of {k('Y')} with respect to {k('X')} for
                        the {k('D = 0')} group
                    </>,
                    isCorrect: false,
                    feedback: <>
                        {b(2)} is the slope for the {k('D = 0')} group.
                    </>
                },
                {
                    id: 'dxx-takeaway1-choice-D',
                    index: 'D',
                    text: <>The average effect of {k('D')} on {k('Y')}</>,
                    isCorrect: false,
                    feedback: <>
                        The effect of {k('D')} is {k('\\beta_1 + \\beta_3 X')},
                        which changes with {k('X')}. No single coefficient
                        gives the effect of {k('D')} once the interaction is
                        included.
                    </>
                },
                {
                    id: 'dxx-takeaway1-choice-E',
                    index: 'E',
                    text: <>
                        The additional effect on {k('Y')} when
                        both {k('D = 1')} and {k('X = 1')}, beyond their
                        separate effects
                    </>,
                    isCorrect: false,
                    feedback: <>
                        This borrows the logic of a dummy-by-dummy
                        interaction. {k('X')} is continuous, so {b(3)} is the
                        change in the {k('X')}-slope per unit of {k('X')}, not
                        an extra shift for a single cell.
                    </>
                }
            ]
        },
        {
            questionId: 52,
            questionText: <>
                In the model {k(DXX_MODEL)}, what is the effect
                on {k('Y')} of moving {k('D')} from 0 to 1,
                holding {k('X')} constant?
            </>,
            choices: [
                {
                    id: 'dxx-takeaway2-choice-A',
                    index: 'A',
                    text: b(1),
                    isCorrect: false,
                    feedback: <>
                        {b(1)} alone gives the effect of {k('D')} only
                        when {k('X = 0')}, which is rarely a meaningful value.
                        At other values of {k('X')}, it misses part of what
                        changes when {k('D')} switches from 0 to 1.
                    </>
                },
                {
                    id: 'dxx-takeaway2-choice-B',
                    index: 'B',
                    text: b(3),
                    isCorrect: false,
                    feedback: <>
                        {b(3)} describes how the slope on {k('X')} differs
                        between the two groups. On its own, it is not the
                        change in {k('Y')} when {k('D')} switches from 0 to 1.
                    </>
                },
                {
                    id: 'dxx-takeaway2-choice-C',
                    index: 'C',
                    text: k('\\beta_1 + \\beta_3 X_i'),
                    isCorrect: true,
                    feedback: <>
                        With {k('D = 1')}, the model is
                        {' '}{k('Y = (\\beta_0 + \\beta_1) + '
                            + '(\\beta_2 + \\beta_3) X')}.
                        With {k('D = 0')}, it is
                        {' '}{k('Y = \\beta_0 + \\beta_2 X')}. Subtracting
                        gives {k('\\beta_1 + \\beta_3 X')}. The
                        effect of {k('D')} therefore depends on the value
                        of {k('X')}: the vertical gap between the two
                        groups&rsquo; lines changes as {k('X')} changes,
                        unless {k('\\beta_3 = 0')}.
                    </>
                },
                {
                    id: 'dxx-takeaway2-choice-D',
                    index: 'D',
                    text: k('\\beta_1 + \\beta_3'),
                    isCorrect: false,
                    feedback: <>
                        This expression equals the effect of {k('D')} only at
                        one particular value, {k('X = 1')}. Because {k('X')} is
                        continuous and takes many values, it is not the
                        general effect of {k('D')}.
                    </>
                },
                {
                    id: 'dxx-takeaway2-choice-E',
                    index: 'E',
                    text: k('\\beta_1 + \\beta_2 + \\beta_3 X_i'),
                    isCorrect: false,
                    feedback: <>
                        {b(2)} belongs to a term that does not change
                        when {k('D')} switches from 0 to 1, so it should not
                        be part of the effect of {k('D')}. Including it
                        overstates the change in {k('Y')}.
                    </>
                }
            ]
        },
        {
            questionId: 53,
            questionText: <>
                A regression of hourly wage on union membership
                ({k('\\text{Union} = 1')} for union members), years of
                education ({k('\\text{Educ}')}), and their interaction
                gives: {k(WAGE_EQUATION)}. What is the predicted wage
                difference between union and non-union workers who have 10
                years of education?
            </>,
            choices: [
                {
                    id: 'dxx-takeaway3-choice-A',
                    index: 'A',
                    text: '$1.50',
                    isCorrect: false,
                    feedback: <>
                        $1.50 is the coefficient on {k('\\text{Union}')},
                        which gives the union&ndash;non-union difference only
                        for workers with zero years of education. The question
                        asks about workers with 10 years.
                    </>
                },
                {
                    id: 'dxx-takeaway3-choice-B',
                    index: 'B',
                    text: '−$1.00',
                    isCorrect: false,
                    feedback: <>
                        This is only one piece of the
                        calculation, {k('(-0.10)(10)')}. On its own it is not
                        the wage difference between the two groups.
                    </>
                },
                {
                    id: 'dxx-takeaway3-choice-C',
                    index: 'C',
                    text: '$1.00',
                    isCorrect: false,
                    feedback: 'This answer uses the interaction coefficient '
                        + 'with the wrong sign. Check the sign of each '
                        + 'coefficient in the estimated equation.'
                },
                {
                    id: 'dxx-takeaway3-choice-D',
                    index: 'D',
                    text: '$0.80',
                    isCorrect: false,
                    feedback: '$0.80 is a change in wages per additional year '
                        + 'of education, a slope. The question asks for a '
                        + 'difference in predicted wage levels between two '
                        + 'groups of workers.'
                },
                {
                    id: 'dxx-takeaway3-choice-E',
                    index: 'E',
                    text: '$0.50',
                    isCorrect: true,
                    feedback: <>
                        The union&ndash;non-union difference
                        is {k('\\beta_1 + \\beta_3 \\cdot \\text{Educ}')}.
                        At {k('\\text{Educ} = 10')}:
                        {' '}{k('1.50 + (-0.10)(10) = 1.50 - 1.00 = '
                            + '\\$0.50')}. Because the interaction coefficient
                        is negative, union members have a flatter return to
                        education, so the union premium shrinks as education
                        rises.
                    </>
                }
            ]
        },
        {
            questionId: 54,
            questionText: <>
                In the model {k(DXX_MODEL)}, which null hypothesis tests
                whether the relationship between {k('Y')} and {k('X')} is
                identical for the {k('D = 0')} and {k('D = 1')} groups (same
                intercept and same slope)?
            </>,
            choices: [
                {
                    id: 'dxx-takeaway4-choice-A',
                    index: 'A',
                    text: <>{k('H_0: \\beta_3 = 0')}, using a t-test</>,
                    isCorrect: false,
                    feedback: <>
                        Testing {k('\\beta_3 = 0')} checks only whether the
                        slopes are equal. Two lines with equal slopes can
                        still be different lines.
                    </>
                },
                {
                    id: 'dxx-takeaway4-choice-B',
                    index: 'B',
                    text: <>{k('H_0: \\beta_1 = 0')}, using a t-test</>,
                    isCorrect: false,
                    feedback: <>
                        Testing {k('\\beta_1 = 0')} checks only whether the
                        intercepts are equal. Two lines with the same
                        intercept can still be different lines.
                    </>
                },
                {
                    id: 'dxx-takeaway4-choice-C',
                    index: 'C',
                    text: <>
                        {k('H_0: \\beta_1 = 0')} and {k('\\beta_3 = 0')},
                        using an F-test
                    </>,
                    isCorrect: true,
                    feedback: <>
                        For the two groups to have identical regression lines,
                        both the intercept difference ({b(1)}) and the slope
                        difference ({b(3)}) must be zero. Under this null, the
                        model collapses to {k('Y = \\beta_0 + \\beta_2 X')} for
                        everyone. Because it involves two restrictions at
                        once, it is tested jointly with an F-test rather than
                        with separate t-tests.
                    </>
                },
                {
                    id: 'dxx-takeaway4-choice-D',
                    index: 'D',
                    text: <>
                        {k('H_0: \\beta_2 = 0')} and {k('\\beta_3 = 0')},
                        using an F-test
                    </>,
                    isCorrect: false,
                    feedback: <>
                        This hypothesis asks whether {k('X')} has any effect
                        on {k('Y')}, not whether the two groups differ. It
                        places no restriction on the coefficient
                        on {k('D')}.
                    </>
                },
                {
                    id: 'dxx-takeaway4-choice-E',
                    index: 'E',
                    text: <>
                        {k('H_0: \\beta_1 + \\beta_3 = 0')}, using a t-test
                    </>,
                    isCorrect: false,
                    feedback: <>
                        This single restriction only says the two
                        groups&rsquo; predictions are equal at one value
                        of {k('X')} ({k('X = 1')}). Two lines can meet at one
                        point and still be different everywhere else.
                    </>
                }
            ]
        }
    ];

    useEffect(() => {
        if (visibleIndex === questions.length) {
            handleProgress(3);
        }
    }, [visibleIndex, questions.length]);

    return (
        <>
            {questions.slice(0, visibleIndex + 1).map((q, idx) => (
                <TakeawayQuestion
                    key={q.questionId}
                    questionId={q.questionId}
                    questionText={q.questionText}
                    choices={q.choices}
                    submissionId={submissionId}
                    onCorrect={() => setVisibleIndex(i => Math.max(i, idx + 1))}
                />
            ))}
            {visibleIndex === questions.length && (
                <>
                    <div className="mx-3 mb-3 fw-medium text-center">
                        You&rsquo;ve successfully completed D &times; X
                        interactions!<br />
                        &#127881; &#127881; &#127881;
                    </div>
                    {showNextModule && <>
                        <div className="simulation__step-prompt
                            mt-3 text-center mb-3">
                            You can move on to X1 &times; X2 interactions
                            whenever you&rsquo;re ready.
                        </div>
                        <div style={{display: 'flex',
                            justifyContent: 'center', gap: '10px'}}>
                            <button className="btn btn-primary"
                                onClick={() => setStage(2)}>
                                X1 &times; X2
                            </button>
                        </div>
                    </>}
                </>
            )}
        </>
    );
};

DxXTakeaway.propTypes = {
    submissionId: PropTypes.number,
    showNextModule: PropTypes.bool,
    setStage: PropTypes.func.isRequired,
    setProgress: PropTypes.func.isRequired,
    progress: PropTypes.arrayOf(PropTypes.number).isRequired,
    stage: PropTypes.number.isRequired
};
