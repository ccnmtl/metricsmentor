import { useCallback, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { PromptBlock } from '../../PromptBlock';
import { Katex } from '../../utils/katexComponent';
import { WageNoInteractionTable, WageWithInteractionTable,
    QuizScoreNoInteractionTable,
    QuizScoreWithInteractionTable } from './d1xd2Tables';
import { D1D2Quizzes } from './d1d2QuizData';
import { scrollTo } from '../../utils/utils';


export const RealDataD1D2 = ({
    selected, setSelected, checkedModels, setCheckedModels,
    submissionId, completedDatasets, setCompletedDatasets,
    onQuizProgress, blackSouthRevealed
}) => {
    const DATASETS = [
        {
            id: 'dataset1',
            name: 'Wages Black-South',
            description:
                'Wage observations for Black and non-Black individuals across '
                + 'Southern and non-Southern U.S. states',
        },
        {
            id: 'dataset2',
            name: 'Learning app intervention',
            description:
                'Quiz scores from a randomized experiment comparing textbook '
                + 'and online learning tool on student learning gains',
        },
    ];

    const handleDataset = (idx) => {
        setSelected(idx);
        setCheckedModels({ noInteraction: true, withInteraction: false });
    };

    const continuedRef = useRef(false);
    const handleContinue = () => {
        continuedRef.current = true;
        setSelected(null);
        // re-hide any values user had unlocked.
        if (onQuizProgress) {
            DATASETS.forEach((_, i) => onQuizProgress(i, 0));
        }
    };

    useEffect(() => {
        if (continuedRef.current && selected === null) {
            continuedRef.current = false;
            scrollTo('d1d2-choose-dataset');
        }
    }, [selected]);

    const handleComplete = useCallback((idx) => {
        setCompletedDatasets(prev =>
            prev.includes(idx) ? prev : [...prev, idx]);
    }, [setCompletedDatasets]);

    const handleCheckbox = (model) => {
        setCheckedModels(prev => ({
            ...prev,
            [model]: !prev[model],
        }));
    };

    return (
        <>
            <p>
                Let&rsquo;s apply what you&rsquo;ve
                learned about <Katex tex={'D_1\\mathord{\\times}D_2'} /> using
                real-world datasets.
            </p>
            <p id="d1d2-choose-dataset">
                Choose a dataset for your analysis:
            </p>
            <ul className='choice-list dataset-opt'>
                {DATASETS.map((dataset, i) => (
                    <li className="form-check d-flex mb-2" key={i}>
                        <input
                            className="form-check-input"
                            type="radio"
                            id={dataset.id}
                            name="d1d2-data-choice"
                            value={dataset.id}
                            checked={selected === i}
                            onChange={() => handleDataset(i)}
                        />
                        <label htmlFor={dataset.id}
                            className="form-check-label pb-2 me-2">
                            <p className="mb-0 d-flex align-items-center">
                                {dataset.name}
                                {completedDatasets.includes(i) && (
                                    <span className="ms-2 status-checkmark">
                                        &#10003;
                                    </span>
                                )}
                            </p>
                            <p className="mb-0">
                                {dataset.description}
                            </p>
                        </label>
                    </li>
                ))}
            </ul>
            {selected === null && completedDatasets.length > 0 && (
                <p className="fw-bold">
                    You can analyze another dataset, or proceed to Takeaway
                    questions.
                </p>
            )}
            <PromptBlock text={<>
                Review the regression equation forms and coefficients. This may
                help as you continue with your analysis.
            </>} />
            <button
                className="btn btn-primary mt-2"
                data-bs-toggle="modal"
                data-bs-target="#equationsCoefficientsD1D2Modal">
                Equations and coefficients
            </button>
            {selected === 0 && <>
                <h3 className="pt-3">Wages Black-South</h3>
                <p><b>Source:</b> Wooldridge, J.M. (2020). Introductory
                    Econometrics: A Modern Approach (7th ed.). South-Western
                    Cengage Learning.
                </p>
                <p>
                    This dataset contains wage observations for Black and
                    non-Black individuals across Southern and non-Southern U.S.
                    states, allowing for comparison across both race and region.
                </p>
                <p>
                    <b>Variables:</b>
                </p>
                <ul className="list-unstyled ms-3">
                    <li><Katex tex={'South=0'} />: Non-Southern states</li>
                    <li><Katex tex={'South=1'} />: Southern states</li>
                    <li><Katex tex={'Black=0'} />: Non-Black individuals</li>
                    <li><Katex tex={'Black=1'} />: Black individuals</li>
                </ul>

                <div className="form-check mt-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="d1d2-no-interaction-check"
                        checked={checkedModels.noInteraction}
                        onChange={() => handleCheckbox('noInteraction')}
                    />
                    <label htmlFor="d1d2-no-interaction-check"
                        className={'form-check-label'
                            + (checkedModels.noInteraction
                                ? ' text-primary' : '')}>
                        No-interaction model
                    </label>
                </div>
                {checkedModels.noInteraction ? (
                    <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                        <p className='fw-bold'>Resulting regression equation,
                            no-interaction:
                        </p>
                        <Katex tex={
                            '\\hat{Y} = \\hat\\beta_0 + \\hat\\beta_1 '
                            + 'D_{\\text{Black}} + \\hat\\beta_2 '
                            + 'D_{\\text{South}}'
                        } />
                        <p className="mt-3"></p>
                        <Katex tex={
                            '\\widehat{\\text{Wage}} = 1020 - 99'
                            + '\\text{South} - 222'
                            + '\\text{Black}'
                        } />
                        <WageNoInteractionTable />
                    </div>
                ) : (
                    <div className="dataset-variable-item" />
                )}

                <div className="form-check mt-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="d1d2-with-interaction-check"
                        checked={checkedModels.withInteraction}
                        onChange={() => handleCheckbox('withInteraction')}
                    />
                    <label htmlFor="d1d2-with-interaction-check"
                        className={'form-check-label'
                            + (checkedModels.withInteraction
                                ? ' text-primary' : '')}>
                        With-interaction model
                    </label>
                </div>
                {checkedModels.withInteraction ? (
                    <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                        <p className='fw-bold'>Resulting regression equation,
                            with interaction:
                        </p>
                        <Katex tex={
                            '\\widehat{\\text{Wage}} = 1015 - 83'
                            + '\\text{South} - 155\\text{Black}'
                            + '- 113 (\\text{Black} \\times \\text{South})'
                        } />
                        <WageWithInteractionTable
                            revealed={blackSouthRevealed} />
                    </div>
                ) : (
                    <div className="dataset-variable-item" />
                )}
            </>}
            {selected === 1 && <>
                <h3 className="pt-5 pb-3">Learning app intervention</h3>
                <p><b>Source</b>: Seyhan Erden, Spring 2026 Introduction to
                Econometrics in-class experiment.</p>
                <p>
                    This dataset contains pre- and post-quiz scores from a
                    randomized experiment comparing two instructional methods.
                    Students were assigned to either conventional textbook
                    instruction or Metrics Mentor, an online learning app. Each
                    student&rsquo;s score-gain measures learning outcomes
                    across the two groups.
                </p>
                <p>
                    <b>Variables:</b>
                </p>
                <ul className="list-unstyled ms-3">
                    <li><Katex tex={'Post=0'} />: Before intervention</li>
                    <li><Katex tex={'Post=1'} />: After intervention</li>
                    <li><Katex tex={'Treatment=0'} />:
                        Control group with textbook</li>
                    <li><Katex tex={'Treatment=1'} />:
                        Treatment group with learning app</li>
                </ul>

                <div className="form-check mt-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="d1d2-no-interaction-check-2"
                        checked={checkedModels.noInteraction}
                        onChange={() => handleCheckbox('noInteraction')}
                    />
                    <label htmlFor="d1d2-no-interaction-check-2"
                        className={'form-check-label'
                            + (checkedModels.noInteraction
                                ? ' text-primary' : '')}>
                        No-interaction model
                    </label>
                </div>
                {checkedModels.noInteraction ? (
                    <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                        <p className='fw-bold'>Resulting regression equation,
                            no-interaction:
                        </p>
                        <Katex tex={
                            '\\hat{Y} = \\hat\\beta_0 + \\hat\\beta_1 '
                            + 'D_{\\text{Post}} + \\hat\\beta_2 '
                            + 'D_{\\text{Treatment}}'
                        } />
                        <p className="mt-3"></p>
                        <Katex tex={
                            '\\widehat{\\text{quizScore}} = 4.29 + 1.11'
                            + '\\text{Post} - 0.18'
                            + '\\text{Treatment}'
                        } />
                        <div className="table-responsive">
                            <QuizScoreNoInteractionTable />
                        </div>
                    </div>
                ) : (
                    <div className="dataset-variable-item" />
                )}

                <div className="form-check mt-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="d1d2-with-interaction-check-2"
                        checked={checkedModels.withInteraction}
                        onChange={() => handleCheckbox('withInteraction')}
                    />
                    <label htmlFor="d1d2-with-interaction-check-2"
                        className={'form-check-label'
                            + (checkedModels.withInteraction
                                ? ' text-primary' : '')}>
                        With-interaction model
                    </label>
                </div>
                {checkedModels.withInteraction ? (
                    <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                        <p className='fw-bold'>Resulting regression equation,
                            with interaction:
                        </p>
                        <Katex tex={
                            '\\widehat{\\text{quizScore}} = 4.55 + 0.60'
                            + '\\text{Post} - 0.70'
                            + '\\text{Treatment} + 1.04'
                            + '(\\text{Post} \\times \\text{Treatment})'
                        } />
                        <div className="table-responsive">
                            <QuizScoreWithInteractionTable />
                        </div>
                    </div>
                ) : (
                    <div className="dataset-variable-item" />
                )}
            </>}
            {/* Quizzes for both datasets stay mounted so progress is kept
                when switching between datasets. */}
            {selected !== null && DATASETS.map((dataset, i) => (
                <div key={dataset.id}
                    className={selected === i ? '' : 'd-none'}>
                    <D1D2Quizzes
                        datasetIdx={i}
                        submissionId={submissionId}
                        onComplete={handleComplete}
                        onProgress={onQuizProgress}
                        onContinue={handleContinue}
                    />
                </div>
            ))}
        </>
    );
};

RealDataD1D2.propTypes = {
    selected: PropTypes.number,
    setSelected: PropTypes.func.isRequired,
    checkedModels: PropTypes.shape({
        noInteraction: PropTypes.bool,
        withInteraction: PropTypes.bool,
    }).isRequired,
    setCheckedModels: PropTypes.func.isRequired,
    submissionId: PropTypes.number,
    completedDatasets: PropTypes.arrayOf(PropTypes.number).isRequired,
    setCompletedDatasets: PropTypes.func.isRequired,
    onQuizProgress: PropTypes.func,
    blackSouthRevealed: PropTypes.arrayOf(PropTypes.string).isRequired,
};
