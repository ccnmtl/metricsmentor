import PropTypes from 'prop-types';
import { PromptBlock } from '../../PromptBlock';
import { Katex } from '../../utils/katexComponent';
import { inlineKatex } from '../../utils/utils';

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
                A DxX interaction allows the relationship between X and Y to
                differ between the D=0 and D=1 groups. Without the
                interaction, both groups have the same slope. Adding the
                interaction term allows each group to have a different slope,
                with {inlineKatex('\\beta_3')} measuring the difference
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
                'Notice whether the predicted difference between D=0 and D=1 '
                + 'changes as X changes.',
            ]} />

            <div className="form-check mt-3">
                <input
                    className="form-check-input"
                    type="checkbox"
                    id="dxx-no-interaction-check"
                    checked={checkedModels.noInteraction}
                    onChange={() => handleCheckbox('noInteraction')}
                />
                <label className="form-check-label"
                    htmlFor="dxx-no-interaction-check">
                    No-interaction model
                </label>
            </div>
            {checkedModels.noInteraction ? (
                <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                    <p>
                        In a no-interaction model, X has the same effect on Y
                        for both D=0 and D=1 groups. The two regression lines
                        have the same slope and are parallel. The predicted
                        difference in Y between the groups remains constant at
                        every value of X.
                    </p>
                    <p className='fw-bold'>For no-interaction model:</p>

                    <Katex tex={
                        '\\hat{Y}_i = \\hat\\beta_0 + \\hat\\beta_1 D_i '
                        + '+ \\hat\\beta_2 X_i'
                    } />

                    <p className='mt-4 fw-bold'>
                        Resulting regression equation:
                    </p>

                    <Katex tex={
                        '\\hat{Y} = 372.98 + 34.27 D + 6.81 X'
                    } />

                    <div className='mt-4'><b>Key Points:</b>
                        <ul>
                            <li>
                                For both D=0 and D=1 regressions: Without
                                interaction, the model assumes the two groups
                                have identical regression slopes,{' '}
                                <Katex tex={'\\hat\\beta_2'} />, and are
                                parallel.
                            </li>
                            <li>
                                Interpretation for both groups: a one-unit
                                increase in X is associated with 6.81 unit
                                change in Y.
                            </li>
                            <li>
                                The predicted difference in Y between the
                                groups doesn’t change with X:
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
        </>
    );
};

WhatIsDxX.propTypes = {
    checkedModels: PropTypes.shape({
        noInteraction: PropTypes.bool.isRequired,
    }).isRequired,
    setCheckedModels: PropTypes.func.isRequired,
};
