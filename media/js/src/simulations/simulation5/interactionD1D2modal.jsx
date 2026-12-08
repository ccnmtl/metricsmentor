import { Katex } from '../../utils/katexComponent';
import { inlineKatex } from '../../utils/utils';
import { GenericModal } from '../../Modal';

export const InteractionsD1D2Modal = () => {
    return (
        <GenericModal
            modalId="interactionOfVariablesModal"
            title={<>
                Interaction of variables:
                {inlineKatex('D_1\\mathord{\\times}D_2')}
            </>}
            bodyContent={<>
                <p className="mt-4">
                    A <b>dummy variable</b> {inlineKatex('D')} is a binary
                    variable that takes the value of either 0 or 1 to represent
                    two categories or conditions.
                </p>
                <p>
                    <b>No-interaction equation:</b><br />
                    <Katex tex={
                        'Y_i = \\beta_0 + \\beta_1 D_{1i} '
                        + '+ \\beta_2 D_{2i} '
                        + '+ u_i'
                    } />
                </p>
                <p>
                    <b>With-interaction equation:</b><br />
                    <Katex tex={
                        'Y_i = \\beta_0 + \\beta_1 D_{1i} '
                        + '+ \\beta_2 D_{2i} '
                        + '+ \\beta_3(D_{1i}\\mathord{\\times}D_{2i}) '
                        + '+ u_i'
                    } />
                </p>
                <table className="table mt-5">
                    <thead className="table-group-divider">
                        <tr>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                Notation / Coefficient
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                Definition
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_1, D_2'}/>
                            </td>
                            <td className="text-nowrap">
                                Dummy variables
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_1\\mathord{\\times}D_2'} />
                            </td>
                            <td className="text-nowrap">
                                Interaction term
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0'} />
                            </td>
                            <td className="text-nowrap">
                                <p className="mt-0 p-0 mb-3">
                                    <b>No-interaction:</b><br />
                                    Intercept coefficient<br />
                                    Mean of <Katex tex={'Y'} /> for baseline
                                    group.
                                </p>
                                <p>
                                    <b>With-interaction:</b><br />
                                    Intercept coefficient<br />
                                    Mean of <Katex tex={'Y'} /> for baseline
                                    group.
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />,
                                <Katex tex={'\\,\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                Main-effect coefficients
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <p className="mt-0 p-0 mb-3">
                                    <b>No-interaction:</b><br />
                                    Effect of <Katex tex={'D_2'} /> for
                                    all values of <Katex tex={'D_1'} />.
                                </p>
                                <p>
                                    <b>With-interaction:</b><br />
                                    Effect of <Katex tex={'D_2'} /> when
                                    <Katex tex={'\\,D_1=0'} />.
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_3'} />
                            </td>
                            <td className="text-nowrap">
                                <p className="mt-0 p-0 mb-3">
                                    <b>No-interaction:</b><br />
                                    Not included.
                                </p>
                                <p>
                                    <b>With-interaction:</b><br />
                                    Interaction coefficient.<br />
                                    Change in the effect of
                                    <Katex tex={'\\,D_1'} /> on
                                    <Katex tex={'\\,Y'} /> from
                                    <Katex tex={'\\,D_2=0'} /> to
                                    <Katex tex={'\\,D_2=1'} />.
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table className="table mt-5">
                    <thead className="table-group-divider">
                        <tr>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                <Katex tex={'D_1'} />
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                <Katex tex={'D_2'} />
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                <Katex tex={'E[Y \\mid D_1, D_2]'} /> (No
                                interaction)
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                <Katex tex={'E[Y \\mid D_1, D_2]'} /> (With
                                interaction)
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="text-nowrap">
                                0
                            </td>
                            <td className="text-nowrap">
                                0
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                1
                            </td>
                            <td className="text-nowrap">
                                0
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 + \\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 + \\beta_1'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                0
                            </td>
                            <td className="text-nowrap">
                                1
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 + \\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 + \\beta_2'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                1
                            </td>
                            <td className="text-nowrap">
                                1
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 '
                                + '+ \\beta_1 '
                                + '+ \\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 '
                                + '+ \\beta_1 '
                                + '+ \\beta_2 '
                                + '+ \\beta_3'} />
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table className="table mt-5">
                    <thead className="table-group-divider">
                        <tr>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                Marginal effect
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                No interaction
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                With interaction
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_1'} /> when
                                <Katex tex={'\\,D_2=0'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_1'} /> when
                                <Katex tex={'\\,D_2=1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1 + \\beta_3'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_2'} /> when
                                <Katex tex={'\\,D_1=0'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_2'} /> when
                                <Katex tex={'\\,D_1=1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2 + \\beta_3'} />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </>}
        />
    );
};

export const EquationsCoefficientsD1D2Modal = () => {
    return (
        <GenericModal
            modalId="equationsCoefficientsD1D2Modal"
            title={<>
                Equations and coefficients:
                {inlineKatex('D_1\\mathord{\\times}D_2')}
            </>}
            bodyContent={<>
                <p className="mt-4">
                    A <b>dummy variable</b> {inlineKatex('D')} is a binary
                    variable that takes the value of either 0 or 1 to represent
                    two categories or conditions.
                </p>
                <p>
                    <b>No-interaction equation:</b><br />
                    <Katex tex={
                        'Y_i = \\beta_0 + \\beta_1 D_{1i} '
                        + '+ \\beta_2 D_{2i} '
                        + '+ u_i'
                    } />
                </p>
                <p>
                    <b>With-interaction equation:</b><br />
                    <Katex tex={
                        'Y_i = \\beta_0 + \\beta_1 D_{1i} '
                        + '+ \\beta_2 D_{2i} '
                        + '+ \\beta_3(D_{1i}\\mathord{\\times}D_{2i})'
                    } />
                </p>
                <table className="table mt-5">
                    <thead className="table-group-divider">
                        <tr>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                Notation / Coefficient
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                Definition
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_1, D_2'}/>
                            </td>
                            <td className="text-nowrap">
                                Dummy variables
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_1\\mathord{\\times}D_2'} />
                            </td>
                            <td className="text-nowrap">
                                Interaction term
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0'} />
                            </td>
                            <td className="text-nowrap">
                                <p className="mt-0 p-0 mb-3">
                                    <b>No-interaction:</b><br />
                                    Mean of <Katex tex={'Y'} /> for baseline
                                    group.
                                </p>
                                <p>
                                    <b>With-interaction:</b><br />
                                    Mean of <Katex tex={'Y'} /> for baseline
                                    group.
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />,
                                <Katex tex={'\\,\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                Main-effect coefficients
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <p className="mt-0 p-0 mb-3">
                                    <b>No-interaction:</b><br />
                                    Effect of <Katex tex={'D_2'} /> for
                                    all values of <Katex tex={'D_1'} />.
                                </p>
                                <p>
                                    <b>With-interaction:</b><br />
                                    Effect of <Katex tex={'D_2'} /> when
                                    <Katex tex={'\\,D_1=0'} />.
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_3'} />
                            </td>
                            <td className="text-nowrap">
                                <p className="mt-0 p-0 mb-3">
                                    <b>No-interaction:</b><br />
                                    Not included.
                                </p>
                                <p>
                                    <b>With-interaction:</b><br />
                                    Interaction coefficient.<br />
                                    Change in the effect of
                                    <Katex tex={'\\,D_1'} /> on
                                    <Katex tex={'\\,Y'} /> from
                                    <Katex tex={'\\,D_2=0'} /> to
                                    <Katex tex={'\\,D_2=1'} />.
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table className="table mt-5">
                    <thead className="table-group-divider">
                        <tr>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                <Katex tex={'D_1'} />
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                <Katex tex={'D_2'} />
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                <Katex tex={'E[Y \\mid D_1, D_2]'} /> (No
                                interaction)
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                <Katex tex={'E[Y \\mid D_1, D_2]'} /> (With
                                interaction)
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="text-nowrap">
                                0
                            </td>
                            <td className="text-nowrap">
                                0
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                1
                            </td>
                            <td className="text-nowrap">
                                0
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 + \\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 + \\beta_1'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                0
                            </td>
                            <td className="text-nowrap">
                                1
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 + \\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 + \\beta_2'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                1
                            </td>
                            <td className="text-nowrap">
                                1
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 '
                                + '+ \\beta_1 '
                                + '+ \\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0 '
                                + '+ \\beta_1 '
                                + '+ \\beta_2 '
                                + '+ \\beta_3'} />
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table className="table mt-5">
                    <thead className="table-group-divider">
                        <tr>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                Marginal effect
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                No interaction
                            </th>
                            <th scope="col"
                                className="text-nowrap pe-3 h2">
                                With interaction
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_1'} /> when
                                <Katex tex={'\\,D_2=0'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_1'} /> when
                                <Katex tex={'\\,D_2=1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1 + \\beta_3'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_2'} /> when
                                <Katex tex={'\\,D_1=0'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D_2'} /> when
                                <Katex tex={'\\,D_1=1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2 + \\beta_3'} />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </>}
        />
    );
};
