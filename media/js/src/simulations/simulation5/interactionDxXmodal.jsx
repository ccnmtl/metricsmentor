import { GenericModal } from '../../Modal';
import { Katex } from '../../utils/katexComponent';


export const InteractionsDxXModal = () => {
    return (
        <GenericModal
            modalId="interactionOfVariablesDxXModal"
            title="Interaction of Variables"
            bodyContent={<>
                <ul>
                    <li>
                        <Katex tex={'\\hat\\beta_0 + \\hat\\beta_1'} /> is the
                        intercept in both no- and with-interaction
                    </li>
                    <li>
                        <Katex tex={'\\hat\\beta_2'} /> is the slope for
                        no-interaction
                    </li>
                    <li>
                        <Katex tex={'\\hat\\beta_2 + \\hat\\beta_3'} /> is the
                        slope for with-interaction
                    </li>
                </ul>
            </>}
        />
    );
};

export const EquationsCoefficientsDxXModal = () => {
    return (
        <GenericModal
            modalId="equationsCoefficientsDxXModal"
            title="Equations and Coefficients"
            bodyContent={<p>TBD</p>}
        />
    );
};
