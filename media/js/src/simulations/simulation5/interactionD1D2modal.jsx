import { Katex } from '../../utils/katexComponent';
import { GenericModal } from '../../Modal';

const E00 = 'E(y \\mid D_1=0, D_2=0)';
const E10 = 'E(y \\mid D_1=1, D_2=0)';
const E01 = 'E(y \\mid D_1=0, D_2=1)';
const E11 = 'E(y \\mid D_1=1, D_2=1)';

const equations = [
    `\\hat\\beta_0 = ${E00}`,
    `\\hat\\beta_0 + \\hat\\beta_1 = ${E00} + ${E10}`,
    `\\hat\\beta_0 + \\hat\\beta_2 = ${E00} + ${E01}`,
    `\\hat\\beta_0 + \\hat\\beta_1 + \\hat\\beta_2 = ${E00} + ${E10}`
        + ` + ${E01}`,
    `\\hat\\beta_0 + \\hat\\beta_1 + \\hat\\beta_2 + \\hat\\beta_3 = ${E00}`
        + ` + ${E10} + ${E01} + ${E11}`,
];

export const InteractionsD1D2Modal = () => {
    return (
        <GenericModal
            modalId="interactionOfVariablesModal"
            title="Interaction of Variables"
            bodyContent={<>
                {equations.map((tex) => (
                    <p key={tex} className="mb-2">
                        <Katex tex={tex} />
                    </p>
                ))}
            </>}
        />
    );
};

export const EquationsCoefficientsD1D2Modal = () => {
    return (
        <GenericModal
            modalId="equationsCoefficientsD1D2Modal"
            title="Equations and coefficients"
            bodyContent={<>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Nullam scelerisque, nisi at porta varius, enim sem
                venenatis tortor, vel efficitur nisi nunc ac nisi.
                </p>
            </>}
        />
    );
};
