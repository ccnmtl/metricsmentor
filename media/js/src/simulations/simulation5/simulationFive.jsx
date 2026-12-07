import { useState, useEffect, useRef, useCallback } from 'react';
import { SimulationPanel } from '../../SimulationPanel';
import {
    STATIC_URL, createSubmission, getCoursePk, inlineKatex
} from '../../utils/utils';
import { StepProgressButton } from '../../StepProgressButton';
import { WhatIsD1xD2 } from './whatIsD1xD2';
import { WhatIsDxX } from './whatIsDxX';
import {
    InteractionsD1D2Modal, EquationsCoefficientsD1D2Modal
} from './interactionD1D2modal';
import {
    InteractionsDxXModal, EquationsCoefficientsDxXModal
} from './interactionDxXmodal';
import { NoInteractionTable, WithInteractionTable } from './d1xd2Tables';
import { InteractionGraph, InteractionGraphs } from './interactionGraph';
import { DxXGraphs } from './dxxGraph';
import { RealDataD1D2 } from './realDataD1D2';
import { RealDataDxX } from './realDataDxX';
import { getRevealedValues } from './d1d2QuizData';
import { D1xD2Takeaway } from './d1xd2Takeaway';
import { DxXTakeaway } from './dxxTakeaway';

// const coursePk = getCoursePk();

const X1XX2_READY = false;

export const SimulationFive = () => {
    const [stage, setStage] = useState(0);
    const [submissionId, setSubmissionId] = useState(null);
    const [progress, setProgress] = useState([0, 0, 0]); // Three modules
    const [checkedModels, setCheckedModels] = useState({
        noInteraction: true,
        withInteraction: false,
        effectsDiD: false,
    });
    const [dxxModels, setDxxModels] = useState({
        noInteraction: true,
        withInteraction: false,
    });
    const [dxxRealDataSelected, setDxxRealDataSelected] = useState(null);
    const [dxxRealDataCompleted, setDxxRealDataCompleted] = useState([]);
    const [dxxRealDataModels, setDxxRealDataModels] = useState({
        noInteraction: true,
        withInteraction: false,
    });
    const [realDataSelected, setRealDataSelected] = useState(null);
    const [realDataModels, setRealDataModels] = useState({
        noInteraction: true,
        withInteraction: false,
    });
    const [realDataCompleted, setRealDataCompleted] = useState([]);
    // Number of mini quiz questions answered correctly, per dataset.
    const [realDataQuizProgress, setRealDataQuizProgress] = useState([0, 0]);
    const handleQuizProgress = useCallback((idx, numCorrect) => {
        setRealDataQuizProgress(prev =>
            prev.map((x, i) => i === idx ? numCorrect : x));
    }, []);
    const blackSouthRevealed = getRevealedValues(
        0, realDataQuizProgress[0]);
    const initialized = useRef(false);
    const noModelSelected = !checkedModels.noInteraction
        && !checkedModels.withInteraction
        && !checkedModels.effectsDiD;

    const handleStage = (e) => setStage(parseInt(e.target.value));

    const moduleLabels = ['D1 × D2', 'D × X', 'X1 × X2']
        .slice(0, X1XX2_READY ? 3 : 2);
    const mkModuleBtns = () => moduleLabels
        .map((label, index) => (
            <button onClick={handleStage} key={index}
                value={index} className={'btn btn-primary m-1'}
                disabled={stage === index}>
                {label}
            </button>));

    const mkProgressBar = () => <div className="sim-progress">
        <h4>Your progress:</h4>
        <ul>
            {['Learn', 'Apply', 'Assess'].map((word, i) =>
                <li key={i} className={
                    `${i > progress[stage] ?
                        'incomplete' : 'completed'}`}
                >{word}</li>
            )}
        </ul>
    </div>;

    const preambleStep = {
        stepNumber: '•',
        segment: 'preamble',
        subtitle: 'Simulation 5',
        title: 'Interactions',
        content: <>
            Interaction terms are formed by multiplying two independent
            variables in a regression. This module explores three types of
            interactions:
            <ul>
                <li>between two dummy variables
                    ({inlineKatex('D_1\\mathord{\\times}D_2')}),</li>
                <li>between a dummy and a continuous variable
                    ({inlineKatex('D\\mathord{\\times}X')}), and</li>
                <li>between two continuous variables
                    ({inlineKatex('X_1\\mathord{\\times}X_2')}).</li>
            </ul>
            {mkModuleBtns()}
        </>
    };

    const d1xd2Steps = [
        preambleStep,
        {
            icon: `${STATIC_URL}img/icon-goal.svg`,
            headerId: 'learningObjectiveD1XD2',
            title: 'Learning objectives: D1 × D2 interactions',
            content: <>
                <p>
                After completing this section, you will be able to compare the
                mean outcomes of four groups, use those comparisons to derive
                the {inlineKatex('D_1\\mathord{\\times}D_2')} interaction term,
                and interpret it as the difference-in-differences estimator.
                </p>
                {mkProgressBar()}
            </>
        },
        {
            headerId: 'learnInteractions',
            title: 'What are D1 × D2 interactions?',
            content: <>
                {progress[stage] < 1 && (
                    <WhatIsD1xD2
                        checkedModels={checkedModels}
                        setCheckedModels={setCheckedModels}
                    />
                )}
                <StepProgressButton
                    progress={progress}
                    stage={stage}
                    setProgress={setProgress}
                    continueLabel="Continue to Real dataset »"
                    reviewLabel="Review »"
                    progressNumber={1}
                />
            </>
        },
        ...(progress[stage] > 0
            ? [{
                headerId: 'applyInteractions',
                title: 'Real dataset problem',
                content: <>
                    {progress[stage] === 1 && (
                        <RealDataD1D2
                            selected={realDataSelected}
                            setSelected={setRealDataSelected}
                            checkedModels={realDataModels}
                            setCheckedModels={setRealDataModels}
                            submissionId={submissionId}
                            completedDatasets={realDataCompleted}
                            setCompletedDatasets={setRealDataCompleted}
                            onQuizProgress={handleQuizProgress}
                            blackSouthRevealed={blackSouthRevealed}
                        />
                    )}
                    {(realDataCompleted.length > 0 || progress[stage] > 1)
                        && (
                            <StepProgressButton
                                progress={progress}
                                stage={stage}
                                setProgress={setProgress}
                                continueLabel="Continue to Takeaway »"
                                reviewLabel="Review »"
                                progressNumber={2}
                            />
                        )}
                </>
            }]
            : []),
        ...(progress[stage] > 1
            ? [{
                headerId: 'takeAwayD1D2',
                title: 'Takeaway questions',
                content: (
                    <D1xD2Takeaway
                        submissionId={submissionId}
                        setStage={setStage}
                        setProgress={setProgress}
                        progress={progress}
                        stage={stage}
                    />
                )
            }]
            : [])
    ];

    const dXxSteps = [
        preambleStep,
        {
            icon: `${STATIC_URL}img/icon-goal.svg`,
            headerId: 'learningObjectiveDxX',
            title: 'Learning objectives: D × X interactions',
            content: <>
                <p>
                    After completing this section, you’ll understand how an
                    interaction between a dummy variable, {inlineKatex('D')},
                    and continuous variable, {inlineKatex('X')}, allows
                    different slopes for {inlineKatex('D=0')} and
                    {' '}{inlineKatex('D=1')} groups. You’ll compare this with a
                    no-interaction model, which assumes parallel regression
                    lines, and interpret how the difference between the two
                    groups changes with {inlineKatex('X')}.
                </p>
                {mkProgressBar()}
            </>
        },
        {
            headerId: 'learnDxX',
            title: 'What are D × X interactions?',
            content: <>
                {progress[stage] < 1 && (
                    <WhatIsDxX
                        checkedModels={dxxModels}
                        setCheckedModels={setDxxModels}
                    />
                )}
                <StepProgressButton
                    progress={progress}
                    stage={stage}
                    setProgress={setProgress}
                    continueLabel="Continue to Real dataset »"
                    reviewLabel="Review »"
                    progressNumber={1}
                />
            </>
        },
        ...(progress[stage] > 0
            ? [{
                headerId: 'applyDxX',
                title: 'Real dataset problem',
                content: <>
                    {progress[stage] === 1 && (
                        <RealDataDxX
                            selected={dxxRealDataSelected}
                            setSelected={setDxxRealDataSelected}
                            checkedModels={dxxRealDataModels}
                            setCheckedModels={setDxxRealDataModels}
                            submissionId={submissionId}
                            completedDatasets={dxxRealDataCompleted}
                            setCompletedDatasets={setDxxRealDataCompleted}
                        />
                    )}
                    {(dxxRealDataCompleted.length > 0 || progress[stage] > 1)
                        && (
                            <StepProgressButton
                                progress={progress}
                                stage={stage}
                                setProgress={setProgress}
                                continueLabel="Continue to Takeaway »"
                                reviewLabel="Review »"
                                progressNumber={2}
                            />
                        )}
                </>
            }]
            : []),
        ...(progress[stage] > 1
            ? [{
                headerId: 'takeAwayDxX',
                title: 'Takeaway questions',
                content: (
                    <DxXTakeaway
                        submissionId={submissionId}
                        showNextModule={X1XX2_READY}
                        setStage={setStage}
                        setProgress={setProgress}
                        progress={progress}
                        stage={stage}
                    />
                )
            }]
            : [])
    ];

    const x1xx2Steps = [
        preambleStep,
        {
            icon: `${STATIC_URL}img/icon-goal.svg`,
            headerId: 'learningObjectiveX1xX2',
            title: 'Learning objectives: X1 × X2 interactions',
            content: <>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed do eiusmod tempor incididunt ut labore et dolore
                    magna aliqua. Ut enim ad minim veniam, quis nostrud
                    exercitation ullamco laboris nisi ut aliquip ex ea
                    commodo consequat.
                </p>
                {mkProgressBar()}
            </>
        },
        {
            headerId: 'learnX1xX2',
            title: 'What are X1 × X2 interactions?',
            content: <>
                {progress[stage] < 1 && (
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing
                        elit. Sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua.
                    </p>
                )}
                <StepProgressButton
                    progress={progress}
                    stage={stage}
                    setProgress={setProgress}
                    continueLabel="Continue to Real dataset »"
                    reviewLabel="Review »"
                    progressNumber={1}
                />
            </>
        },
        ...(progress[stage] > 0
            ? [{
                headerId: 'applyX1xX2',
                title: 'Real dataset problem',
                content: <>
                    <p>
                        Pellentesque habitant morbi tristique senectus et netus
                        et malesuada fames ac turpis egestas. Vestibulum tortor
                        quam, feugiat vitae, ultricies eget, tempor sit amet,
                        ante.
                    </p>
                    <StepProgressButton
                        progress={progress}
                        stage={stage}
                        setProgress={setProgress}
                        continueLabel="Continue »"
                        reviewLabel="Review »"
                        progressNumber={2}
                    />
                </>
            }]
            : []),
        ...(progress[stage] > 1
            ? [{
                headerId: 'assessX1xX2',
                title: 'Part 3: Assessing Interactions',
                content: <>
                    <p>
                        Donec eu libero sit amet quam egestas semper. Aenean
                        ultricies mi vitae est. Mauris placerat eleifend leo.
                    </p>
                    <p>
                        Simulation complete! You have learned the basics of
                        Interactions.
                    </p>
                </>
            }]
            : [])
    ];

    useEffect(() => {
        const initializeSubmission = async() => {
            if (!initialized.current && submissionId === null) {
                const currentCoursePk = getCoursePk();
                initialized.current = true;
                try {
                    const subId = await createSubmission(
                        currentCoursePk, null, 5);
                    setSubmissionId(subId);
                } catch (error) {
                    initialized.current = false;
                    console.error('Failed to initialize simulation:', error);
                }
            }
        };
        initializeSubmission();
    }, []);

    return (
        <>
            {stage === 0 && (
                <SimulationPanel steps={d1xd2Steps}
                    graphContent={
                        <div className="p-2 p-lg-4" style={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                        }}>
                            {progress[stage] >= 1 ? (
                                realDataSelected === 0 ? (
                                    <InteractionGraphs
                                        dataset="blackSouth"
                                        models={realDataModels}
                                        revealed={blackSouthRevealed}
                                    />
                                ) : realDataSelected === 1 ? (
                                    <InteractionGraphs
                                        dataset="quizScore"
                                        models={realDataModels}
                                    />
                                ) : (
                                    <div style={{
                                        alignItems: 'center',
                                        color: '#555',
                                        display: 'flex',
                                        fontSize: '1.2rem',
                                        height: '100%',
                                        justifyContent: 'center',
                                    }}>
                                        Choose a dataset to begin
                                    </div>
                                )
                            ) : checkedModels.effectsDiD ? (
                                <InteractionGraph
                                    dataset="did"
                                    model="withInteraction"
                                />
                            ) : noModelSelected ? (
                                <div style={{
                                    alignItems: 'center',
                                    color: '#555',
                                    display: 'flex',
                                    fontSize: '1.2rem',
                                    height: '100%',
                                    justifyContent: 'center',
                                }}>
                                    Choose a dataset to begin
                                </div>
                            ) : (
                                <>
                                    {checkedModels.noInteraction && (
                                        <NoInteractionTable />
                                    )}
                                    {checkedModels.withInteraction && (
                                        <WithInteractionTable />
                                    )}
                                </>
                            )}
                        </div>
                    }
                    modals={[
                        <InteractionsD1D2Modal key="d1d2-modal" />,
                        <EquationsCoefficientsD1D2Modal
                            key="d1d2-equations-modal" />,
                    ]}
                />
            )}
            {stage === 1 && (
                <SimulationPanel steps={dXxSteps}
                    graphContent={
                        <div className="p-2 p-lg-4" style={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                        }}>
                            {progress[stage] < 1 ? (
                                <DxXGraphs dataset="learning"
                                    models={dxxModels} />
                            ) : dxxRealDataSelected === 0 ? (
                                <DxXGraphs dataset="earnings"
                                    models={dxxRealDataModels} />
                            ) : dxxRealDataSelected === 1 ? (
                                <DxXGraphs dataset="mathScore"
                                    models={dxxRealDataModels} />
                            ) : dxxRealDataSelected === null && (
                                <div className="interaction-graphs__empty">
                                    Choose a dataset to begin
                                </div>
                            )}
                        </div>
                    }
                    modals={[
                        <InteractionsDxXModal key="dxx-modal" />,
                        <EquationsCoefficientsDxXModal
                            key="dxx-equations-modal" />,
                    ]}
                />
            )}
            {stage === 2 && (
                <SimulationPanel steps={x1xx2Steps}
                    graphContent={<div className="p-4">Interactive Graph</div>}
                    modals={[]}
                />
            )}
        </>
    );
};
