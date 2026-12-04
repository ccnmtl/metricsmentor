import PropTypes from 'prop-types';
import { PromptBlock } from '../../PromptBlock';
import { Katex } from '../../utils/katexComponent';
import { inlineKatex } from '../../utils/utils';
import {
    DxXNoInteractionTable, DxXWithInteractionTable
} from './dxxTables';

export const WhatIsDxX = ({ checkedModels, setCheckedModels }) => {

    const handleCheckbox = (model) => {
        setCheckedModels(prev => ({
            ...prev,
            [model]: !prev[model],
        }));
    };

    return (
        <>
            <p>
                A {inlineKatex('D\\mathord{\\times}X')} interaction allows the
                relationship between {inlineKatex('X')} and {inlineKatex('Y')}
                to differ between the {inlineKatex('D=0')} and
                {' '}{inlineKatex('D=1')} groups. Without the interaction, both
                groups have the same slope. Adding the interaction term allows
                each group to have a different slope, with
                {' '}{inlineKatex('\\beta_3')} measuring the difference
                between them.
            </p>
            <PromptBlock
                text="First, take a moment to review the basic concepts relevant
                to interaction of variables. This will help as you continue
                with these activities." />

            <button
                className="btn btn-sm btn-primary mb-4"
                data-bs-toggle="modal"
                data-bs-target="#interactionOfVariablesDxXModal"
                data-cy="interaction-of-variables-dxx-btn">
                    Interaction of Variables
            </button>

            <h3>Learning segment activity prompt</h3>
            <PromptBlock list={[
                'Select each case and compare the equations, tables, and '
                + 'graphs.',
                'Pay attention to the intercepts, slopes, and distance '
                + 'between the two regression lines.',
                <span key="dxx-prompt-difference">
                    Notice whether the predicted difference between
                    {' '}{inlineKatex('D=0')} and {inlineKatex('D=1')} changes
                    as {inlineKatex('X')} changes.
                </span>,
            ]} />

            <div className="form-check mt-3">
                <input
                    className="form-check-input"
                    type="checkbox"
                    id="dxx-no-interaction-check"
                    checked={checkedModels.noInteraction}
                    onChange={() => handleCheckbox('noInteraction')}
                />
                <label htmlFor="dxx-no-interaction-check"
                    className={'form-check-label'
                        + (checkedModels.noInteraction
                            ? ' text-primary' : '')}>
                    No-interaction model
                </label>
            </div>
            {checkedModels.noInteraction ? (
                <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                    <p>
                        In a no-interaction model, {inlineKatex('X')} has the
                        same effect on {inlineKatex('Y')} for both
                        {' '}{inlineKatex('D=0')} and {inlineKatex('D=1')}
                        {' '}groups. The two regression lines have the same
                        slope and are parallel. The predicted difference in
                        {' '}{inlineKatex('Y')} between the groups remains
                        constant at every value of {inlineKatex('X')}.
                    </p>
                    <p className='fw-bold'>For no-interaction model:</p>

                    <Katex tex={
                        '\\hat{Y} = \\hat\\beta_0 + \\hat\\beta_1 D '
                        + '+ \\hat\\beta_2 X'
                    } />

                    <p className='mt-4 fw-bold'>
                        Resulting regression equation:
                    </p>

                    <Katex tex={
                        '\\hat{Y} = 372.98 + 34.27 D + 6.81 X'
                    } />

                    <DxXNoInteractionTable />

                    <div className='mt-4'><b>Key Points:</b>
                        <ul>
                            <li>
                                For both {inlineKatex('D=0')} and
                                {' '}{inlineKatex('D=1')} regressions: Without
                                interaction, the model assumes the two groups
                                have identical regression slopes,{' '}
                                <Katex tex={'\\hat\\beta_2'} />, and are
                                parallel.
                            </li>
                            <li>
                                Interpretation for both groups: a one-unit
                                increase in {inlineKatex('X')} is associated
                                with 6.81 unit change in {inlineKatex('Y')}.
                            </li>
                            <li>
                                The predicted difference in
                                {' '}{inlineKatex('Y')} between the groups
                                doesn’t change with {inlineKatex('X')}:
                                <div className="mt-2">
                                    <Katex tex={
                                        '\\hat{Y}_{D=1} - \\hat{Y}_{D=0} = '
                                        + '[(\\hat\\beta_0 + \\hat\\beta_1) '
                                        + '+ \\hat\\beta_2 X] - '
                                        + '(\\hat\\beta_0 + \\hat\\beta_2 X) '
                                        + '= \\hat\\beta_1 = 34.27'
                                    } />
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            ) : (
                <div className="dataset-variable-item" />
            )}

            <div className="form-check mt-3">
                <input
                    className="form-check-input"
                    type="checkbox"
                    id="dxx-with-interaction-check"
                    checked={checkedModels.withInteraction}
                    onChange={() => handleCheckbox('withInteraction')}
                />
                <label htmlFor="dxx-with-interaction-check"
                    className={'form-check-label'
                        + (checkedModels.withInteraction
                            ? ' text-primary' : '')}>
                    With-interaction model
                </label>
            </div>
            {checkedModels.withInteraction ? (
                <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                    <p>
                        In a model with interaction, the effect of
                        {' '}{inlineKatex('X')} on {inlineKatex('Y')} differs
                        between the {inlineKatex('D=0')} and
                        {' '}{inlineKatex('D=1')} groups. The regression lines
                        have different slopes, so they aren’t parallel. The
                        difference in predicted {inlineKatex('Y')} between the
                        two groups changes with {inlineKatex('X')}.
                    </p>
                    <p className='fw-bold'>For with-interaction model:</p>

                    <Katex tex={
                        '\\hat{Y} = \\hat\\beta_0 + \\hat\\beta_1 D '
                        + '+ \\hat\\beta_2 X '
                        + '+ \\hat\\beta_3 (D\\mathord{\\times}X)'
                    } />

                    <p className='mt-4 fw-bold'>
                        Resulting regression equation:
                    </p>

                    <Katex tex={
                        '\\hat{Y} = 364.85 + 47.63 D + 8.43 X '
                        + '- 2.63 (D\\mathord{\\times}X)'
                    } />

                    <DxXWithInteractionTable />

                    <div className='mt-4'><b>Key Points:</b>
                        <ul>
                            <li>
                                The regression lines aren’t parallel because
                                the two groups have different slopes.
                            </li>
                            <li>
                                For the {inlineKatex('D=0')} group: a one-unit
                                increase in {inlineKatex('X')} is associated
                                with 8.43 unit change in {inlineKatex('Y')}
                                (<Katex tex={'\\hat\\beta_2'} />)
                            </li>
                            <li>
                                For the {inlineKatex('D=1')} group: a one-unit
                                increase in {inlineKatex('X')} is associated
                                with 5.80 unit change in {inlineKatex('Y')}
                                (<Katex
                                    tex={'\\hat\\beta_2 + \\hat\\beta_3'} />)
                            </li>
                            <li>
                                The predicted difference in
                                {' '}{inlineKatex('Y')} between the groups is a
                                function of {inlineKatex('X')}:
                                <div className="mt-2">
                                    <Katex tex={
                                        '\\hat{Y}_{D=1} - \\hat{Y}_{D=0} = '
                                        + '[(\\hat\\beta_0 + \\hat\\beta_1) '
                                        + '+ (\\hat\\beta_2 + \\hat\\beta_3) X]'
                                        + ' - [\\hat\\beta_0 + \\hat\\beta_2 X]'
                                        + ' = \\hat\\beta_1 + \\hat\\beta_3 X'
                                    } />
                                </div>
                            </li>
                            <li>
                                The interaction coefficient,{' '}
                                <Katex tex={'\\hat\\beta_3'} />, measures the
                                difference between the two groups’ slopes.
                            </li>
                        </ul>
                    </div>
                </div>
            ) : (
                <div className="dataset-variable-item" />
            )}

            <p>Let&rsquo;s apply what you&rsquo;ve learned here on
                real-world datasets.</p>
        </>
    );
};

WhatIsDxX.propTypes = {
    checkedModels: PropTypes.shape({
        noInteraction: PropTypes.bool.isRequired,
        withInteraction: PropTypes.bool.isRequired,
    }).isRequired,
    setCheckedModels: PropTypes.func.isRequired,
};
