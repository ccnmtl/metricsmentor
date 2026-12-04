import PropTypes from 'prop-types';
import { PromptBlock } from '../../PromptBlock';
import { Katex } from '../../utils/katexComponent';
import { DiDSetUpTable, DiDyValueTable } from './d1xd2Tables';

export const WhatIsD1xD2 = ({ checkedModels, setCheckedModels }) => {

    const handleCheckbox = (model) => {
        if (model === 'effectsDiD') {
            setCheckedModels(prev => ({
                noInteraction: false,
                withInteraction: false,
                effectsDiD: !prev.effectsDiD,
            }));
        } else {
            setCheckedModels(prev => ({
                ...prev,
                effectsDiD: false,
                [model]: !prev[model],
            }));
        }
    };

    return (
        <>
            <div className="mb-3">
                Interactions between two dummies have two uses:
                <ul>
                    <li>
                        Allowing the regression to estimate a separate mean
                        outcome for each of the four groups formed by two
                        binary variables.
                    </li>
                    <li>
                        Calculating the difference in differences (DiD)
                        estimator to measure the effect of a treatment.
                    </li>
                </ul>
            </div>
            <PromptBlock
                text="First, take a moment to review the basic concepts relevant
                to interaction of variables." />

            <button
                className="btn btn-sm btn-primary mb-4"
                data-bs-toggle="modal"
                data-bs-target="#interactionOfVariablesModal"
                data-cy="interaction-of-variables-btn">
                    Interaction of Variables
            </button>

            <PromptBlock list={[
                'Select each case to evaluate how each case differs.',
                'If there are no interactions you can’t compare four '
                + 'different groups; you can compare two at a time.',
            ]} />

            <div className="form-check mt-3">
                <input
                    className="form-check-input"
                    type="checkbox"
                    id="no-interaction-check"
                    checked={checkedModels.noInteraction}
                    onChange={() => handleCheckbox('noInteraction')}
                />
                <label htmlFor="no-interaction-check"
                    className={'form-check-label'
                        + (checkedModels.noInteraction
                            ? ' text-primary' : '')}>
                    No-interaction model
                </label>
            </div>
            {checkedModels.noInteraction ? (
                <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                    <p>In a no-interaction model, the effect
                        of <Katex tex={'D_1'} /> on <Katex tex={'Y'} /> is
                        the same whether <Katex tex={'D_2'} /> is 0 or 1.
                        There is no interaction term
                        (<Katex tex={'D_1\\mathord{\\times}D_2'} />).</p>
                    <p className='fw-bold'>For no-interaction model:</p>

                    <Katex tex={
                        '\\hat{Y} = \\hat\\beta_0 + \\hat\\beta_1 D_1 '
                        + '+ \\hat\\beta_2 D_2'
                    } />

                    <p className='mt-4 fw-bold'>
                        Resulting regression equation:
                    </p>

                    <Katex tex={
                        '\\hat{Y} = 400.28 + 33.43 D_1 + 23.33 D_2'
                    } />
                    <div className='mt-4'>
                        <PromptBlock text={
                            `Compare the values for Groups B and D to see
                            whether they are equal.`} />
                    </div>
                    <div>
                        <p className='mt-4 fw-bold'>Key point:</p>
                        <ul>
                            <li>
                                Without the interaction term, we can&rsquo;t
                                compare these four groups.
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
                    id="with-interaction-check"
                    checked={checkedModels.withInteraction}
                    onChange={() => handleCheckbox('withInteraction')}
                />
                <label htmlFor="with-interaction-check"
                    className={'form-check-label'
                        + (checkedModels.withInteraction
                            ? ' text-primary' : '')}>
                    With-interaction model
                </label>
            </div>
            {checkedModels.withInteraction ? (
                <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                    <p>With interation, the effect
                        of <Katex tex={'D_1'} /> on <Katex tex={'Y'} /> can
                        differ depending on
                        whether <Katex tex={'D_2'} /> is 0 or 1.
                        The interaction term is
                        (<Katex tex={'D_1\\mathord{\\times}D_2'} />).</p>
                    <p className='fw-bold'>For with-interaction model:</p>

                    <Katex tex={
                        '\\hat{Y} = \\hat\\beta_0 + \\hat\\beta_1 D_1 '
                        + '+ \\hat\\beta_2 D_2 '
                        + '+ \\hat\\beta_3(D_1\\mathord{\\times}D_2)'
                    } />

                    <p className='mt-4 fw-bold'>
                        Resulting regression equation:
                    </p>

                    <Katex tex={
                        '\\hat{Y} = 402.50 + 29.30 D_1 + 16.27 D_2 + '
                        + '12.91 (D_1\\mathord{\\times}D_2)'
                    } />

                    <div className='mt-4'>
                        <PromptBlock text=
                            {`Compare the values for Groups B and D to see
                            whether they are equal.`} />
                    </div>
                    <div>
                        <p className='mt-4 fw-bold'>Key points:</p>
                        <ul>
                            <li className="mb-2">
                                Effect of <Katex tex={'D_1'} /> depends
                                on <Katex tex={'D_2'} />:
                                <ul>
                                    <li>When <Katex tex={
                                        'D_2=0: D_1=\\hat\\beta_1'} /></li>
                                    <li>When <Katex tex={
                                        'D_2=1: D_1=\\hat\\beta_1 + '
                                        + '\\hat\\beta_3'} /></li>
                                </ul>
                            </li>
                            <li className="mb-2">
                                The change in the effect
                                of <Katex tex={'D_1'} /> on
                                <Katex tex={'\\text{ }Y'} /> as
                                <Katex tex={'\\text{ }D_2'} /> goes
                                from 0 to 1:
                                <ul>
                                    <li>
                                        <Katex tex={'(\\hat\\beta_1 + ' +
                                        '\\hat\\beta_3)-\\hat\\beta_1= ' +
                                        '\\hat\\beta_3'} />
                                    </li>
                                </ul>
                            </li>
                            <li className="mb-2">
                                <Katex tex={'\\hat\\beta_3'} /> is the
                                interaction coefficient.
                            </li>
                            <li>
                                Conclusion: We can compare four
                                separate groups.
                            </li>
                        </ul>
                    </div>
                </div>
            ) : (
                <div className="dataset-variable-item" />
            )}

            <h2>Difference-in-Differences (DiD)</h2>
            <p>
                Difference-in-differences (DiD) uses
                a <Katex tex={'D_1\\mathord{\\times}D_2'} /> interaction,
                where one dummy represents time (before vs.
                after) and the other represents group (treated vs. control).
                DiD compares the change over time between the groups.</p>

            <p>Select the following datatset to help you understand DiD:</p>

            <div className="form-check mt-3">
                <input
                    className="form-check-input"
                    type="checkbox"
                    id="effects-did-check"
                    checked={checkedModels.effectsDiD}
                    onChange={() => handleCheckbox('effectsDiD')}
                />
                <label htmlFor="effects-did-check"
                    className={'form-check-label'
                        + (checkedModels.effectsDiD
                            ? ' text-primary' : '')}>
                    Effects as DiD
                </label>
            </div>
            {checkedModels.effectsDiD ? (
                <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                    <p className='fw-bold mb-3'>
                        For our dataset, the resulting with-interaction
                        equation:</p>
                    <Katex tex={
                        '\\hat{Y} = 402.50 + 29.30 D_1 + 16.27 D_2 + '
                            + '12.91 (D_1\\mathord{\\times}D_2)'
                    } />
                    <p className="mt-3 mb-2">
                        Let <Katex tex={'D_1'} /> represent time
                        and <Katex tex={'D_2'} /> group membership:
                    </p>
                    <div className="ps-4">
                        <p className="mb-2">
                            <Katex tex={'D_1 = 0 \\to Before; D_1 = 1 ' +
                            '\\to After'} />
                        </p>
                        <p className="mb-2">
                            <Katex tex={'D_2 = 0 \\to Control; D_2 = 1 \\to' +
                            ' Treated'} />
                        </p>
                    </div>
                    <DiDSetUpTable />
                    <p>
                        The <Katex tex={'Y'} /> values for the Control and
                        Treated groups, before and after:</p>
                    <DiDyValueTable />
                    <div>
                        <p className='mt-4 fw-bold'>Key points:</p>
                        <ul>
                            <li className="mb-2">
                                DiD measures how outcomes change over time for
                                a treated group relative to how much it changes
                                for a control group.
                            </li>
                            <li className="mb-2">
                                DiD = (Treated After − Treated Before) −
                                (Control After − Control Before)<br />
                                <Katex tex={'DiD = 42.21 - 29.30 = 12.91' +
                                ' = \\hat\\beta_3'} />
                            </li>
                            <li className="mb-2">
                                The green dashed line on the graph is the
                                counterfactual for the treated group. It is the
                                predicted path an outcome would have followed
                                for the treated group if the treatment had not
                                occurred.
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

WhatIsD1xD2.propTypes = {
    checkedModels: PropTypes.shape({
        noInteraction: PropTypes.bool.isRequired,
        withInteraction: PropTypes.bool.isRequired,
        effectsDiD: PropTypes.bool.isRequired,
    }).isRequired,
    setCheckedModels: PropTypes.func.isRequired,
};
