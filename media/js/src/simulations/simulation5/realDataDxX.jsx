import { useCallback, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { PromptBlock } from '../../PromptBlock';
import { Katex } from '../../utils/katexComponent';
import { inlineKatex, scrollTo } from '../../utils/utils';
import { D1D2Quizzes } from './d1d2QuizData';
import { DXX_QUIZ_DATA } from './dxxQuizData';
import {
    EarningsNoInteractionTable, EarningsWithInteractionTable,
    MathScoreNoInteractionTable, MathScoreWithInteractionTable
} from './dxxTables';

export const DXX_DATASETS = [
    {
        id: 'dxx-dataset1',
        name: 'Earnings vs. Age by Sex',
        description:
            'Annual earnings observations across different ages for male and '
            + 'female workers in the United States.',
    },
    {
        id: 'dxx-dataset2',
        name: 'Math score vs. Student-Teacher Ratio by OECD country '
            + 'membership',
        description:
            'Math score observations by student-teacher ratio for OECD and '
            + 'non-OECD countries.',
    },
];

const ASEC_URL = 'https://www.census.gov/data/datasets/time-series/demo/cps/'
    + 'cps-asec.2025.html#list-tab-165711867';
const PISA_URL = 'https://doi.org/10.1787/53f23881-en';

export const RealDataDxX = ({
    selected, setSelected, checkedModels, setCheckedModels,
    submissionId, completedDatasets, setCompletedDatasets
}) => {
    const handleDataset = (idx) => {
        setSelected(idx);
        setCheckedModels({ noInteraction: true, withInteraction: false });
    };

    // After finishing a dataset, clear the choice so the learner can pick
    // another one (or redo this one from the start).
    const continuedRef = useRef(false);
    const handleContinue = () => {
        continuedRef.current = true;
        setSelected(null);
    };

    useEffect(() => {
        if (continuedRef.current && selected === null) {
            continuedRef.current = false;
            scrollTo('dxx-choose-dataset');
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
                Let&rsquo;s apply what you&rsquo;ve learned about
                {' '}{inlineKatex('D \\times X')} using real-world datasets.
            </p>
            <p id="dxx-choose-dataset">
                Choose a dataset for your analysis:
            </p>
            <ul className='choice-list dataset-opt'>
                {DXX_DATASETS.map((dataset, i) => (
                    <li className="form-check d-flex mb-2" key={dataset.id}>
                        <input
                            className="form-check-input"
                            type="radio"
                            id={dataset.id}
                            name="dxx-data-choice"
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
                            <p className="mb-0">{dataset.description}</p>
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
                className="btn btn-sm btn-primary mb-4"
                data-bs-toggle="modal"
                data-bs-target="#equationsCoefficientsDxXModal">
                Equations and Coefficients
            </button>
            {selected === 0 && <>
                <h3 className="pt-3">Earnings vs. Age by Sex</h3>
                <p>
                    This dataset contains individual-level earnings and
                    demographic observations from the U.S. Census Bureau’s
                    Annual Social and Economic Supplement (ASEC), allowing for
                    comparison of how annual earnings vary with age across male
                    and female workers in the United States.
                </p>
                <p>
                    <b>Source:</b> U.S. Census Bureau. (2025). Current
                    Population Survey, Annual Social and Economic Supplement
                    (CPS ASEC) 2025.{' '}
                    <a href={ASEC_URL} target="_blank" rel="noreferrer">
                        {ASEC_URL}
                    </a>
                </p>
                <PromptBlock list={[
                    'Select each case and compare the equations, tables, and '
                    + 'graphs.',
                    'Notice the intercepts, slopes, and the predicted gap '
                    + 'between the two regression lines.',
                ]} />
                <p>
                    <b>Variables:</b>
                </p>
                <p className="mb-1">For this dataset:</p>
                <ul className="list-unstyled ms-3">
                    <li>
                        {inlineKatex('\\ln(\\text{Earnings})')}: Log of yearly
                        earnings in dollars
                    </li>
                    <li>{inlineKatex('\\text{Age}')}: Number of years</li>
                    <li>{inlineKatex('\\text{Female}=1')}: Female</li>
                    <li>{inlineKatex('\\text{Female}=0')}: Male</li>
                </ul>

                <div className="form-check mt-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="dxx-real-no-interaction-check"
                        checked={checkedModels.noInteraction}
                        onChange={() => handleCheckbox('noInteraction')}
                    />
                    <label htmlFor="dxx-real-no-interaction-check"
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
                            '\\widehat{\\ln(\\text{Earnings})} = 9.849 '
                            + '- 0.330\\,\\text{Female} + 0.028\\,\\text{Age}'
                        } />
                        <EarningsNoInteractionTable />
                    </div>
                ) : (
                    <div className="dataset-variable-item" />
                )}

                <div className="form-check mt-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="dxx-real-with-interaction-check"
                        checked={checkedModels.withInteraction}
                        onChange={() => handleCheckbox('withInteraction')}
                    />
                    <label htmlFor="dxx-real-with-interaction-check"
                        className={'form-check-label'
                            + (checkedModels.withInteraction
                                ? ' text-primary' : '')}>
                        With-interaction model
                    </label>
                </div>
                {checkedModels.withInteraction ? (
                    <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                        <p className='fw-bold'>Resulting regression equation,
                            with-interaction:
                        </p>
                        <Katex tex={
                            '\\widehat{\\ln(\\text{Earnings})} = 9.516 '
                            + '+ 0.339\\,\\text{Female} + 0.037\\,\\text{Age} '
                            + '- 0.018\\,(\\text{Female} \\times \\text{Age})'
                        } />
                        <EarningsWithInteractionTable />
                    </div>
                ) : (
                    <div className="dataset-variable-item" />
                )}
            </>}
            {selected === 1 && <>
                <h3 className="pt-3">
                    Math Score vs. Student-Teacher Ratio by OECD country
                    membership
                </h3>
                <p>
                    This dataset contains country-level observations on student
                    mathematics performance and school resource variables drawn
                    from the OECD’s 2022 Programme for International Student
                    Assessment (PISA), allowing for comparison of how
                    student-teacher ratios relate to math achievement across
                    OECD member and non-member countries.
                </p>
                <p>
                    <b>Source:</b> OECD. (2023). PISA 2022 Results: The State
                    of Learning and Equity in Education (Vol. I). OECD
                    Publishing.{' '}
                    <a href={PISA_URL} target="_blank" rel="noreferrer">
                        {PISA_URL}
                    </a>
                </p>
                <PromptBlock list={[
                    'Select each case and compare the equations, tables, and '
                    + 'graphs.',
                    'Notice the intercepts, slopes, and the predicted gap '
                    + 'between the two regression lines.',
                ]} />
                <p>
                    <b>Variables:</b>
                </p>
                <p className="mb-1">For this dataset:</p>
                <ul className="list-unstyled ms-3">
                    <li>
                        {inlineKatex('\\text{MathScore}')}: Test score points
                    </li>
                    <li>{inlineKatex('\\text{STR}')}: Student-teacher-ratio</li>
                    <li>
                        {inlineKatex('\\text{OECD}=1')}: OECD nations
                        (Organisation for Economic Co-operation and
                        Development)
                    </li>
                    <li>{inlineKatex('\\text{OECD}=0')}: Non-OECD nations</li>
                </ul>

                <div className="form-check mt-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="dxx-math-no-interaction-check"
                        checked={checkedModels.noInteraction}
                        onChange={() => handleCheckbox('noInteraction')}
                    />
                    <label htmlFor="dxx-math-no-interaction-check"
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
                            '\\widehat{\\text{MathScore}} = 499.780 '
                            + '+ 43.494\\,\\text{OECD} - 4.740\\,\\text{STR}'
                        } />
                        <MathScoreNoInteractionTable />
                    </div>
                ) : (
                    <div className="dataset-variable-item" />
                )}

                <div className="form-check mt-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="dxx-math-with-interaction-check"
                        checked={checkedModels.withInteraction}
                        onChange={() => handleCheckbox('withInteraction')}
                    />
                    <label htmlFor="dxx-math-with-interaction-check"
                        className={'form-check-label'
                            + (checkedModels.withInteraction
                                ? ' text-primary' : '')}>
                        With-interaction model
                    </label>
                </div>
                {checkedModels.withInteraction ? (
                    <div className="ps-4 mt-2 mb-3 dataset-variable-item">
                        <p className='fw-bold'>Resulting regression equation,
                            with-interaction:
                        </p>
                        <Katex tex={
                            '\\widehat{\\text{MathScore}} = 505.473 '
                            + '+ 24.590\\,\\text{OECD} - 5.026\\,\\text{STR} '
                            + '+ 1.175\\,(\\text{OECD} \\times \\text{STR})'
                        } />
                        <MathScoreWithInteractionTable />
                    </div>
                ) : (
                    <div className="dataset-variable-item" />
                )}
            </>}
            {/* Quizzes for both datasets stay mounted so progress is kept
                when switching between datasets. */}
            {selected !== null && DXX_DATASETS.map((dataset, i) => (
                <div key={dataset.id}
                    className={selected === i ? '' : 'd-none'}>
                    <D1D2Quizzes
                        quizData={DXX_QUIZ_DATA}
                        datasetIdx={i}
                        submissionId={submissionId}
                        onComplete={handleComplete}
                        onContinue={handleContinue}
                    />
                </div>
            ))}
        </>
    );
};

RealDataDxX.propTypes = {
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
};
