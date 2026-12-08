import { GenericModal } from '../../Modal';
import { inlineKatex } from '../../utils/utils';
import { Katex } from '../../utils/katexComponent';


export const InteractionsDxXModal = () => {
    return (
        <GenericModal
            modalId="interactionOfVariablesDxXModal"
            title={<>
                Interaction of variables:
                {inlineKatex('D\\mathord{\\times}X')}
            </>}
            bodyContent={<>
                <p className="mt-4">
                    A <b>dummy variable</b> {inlineKatex('D')} is a binary
                    variable that takes the value of either 0 or 1 to represent
                    two categories or conditions.<br />
                    A continuous variable {inlineKatex('X')} takes numerical
                    values over a range.
                </p>
                <p>
                    <b>No-interaction equation:</b><br />
                    <Katex tex={
                        'Y_i = \\beta_0 + \\beta_1 D_{i} '
                        + '+ \\beta_2 X_{i} '
                        + '+ u_i'
                    } />
                </p>
                <p>
                    <b>With-interaction equation:</b><br />
                    <Katex tex={
                        'Y_i = \\beta_0 + \\beta_1 D_{i} '
                        + '+ \\beta_2 X_{i} '
                        + '+ \\beta_3(D_{i}\\mathord{\\times}X_{i}) '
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
                                <Katex tex={'D'}/>
                            </td>
                            <td className="text-nowrap">
                                Dummy variable
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'X'}/>
                            </td>
                            <td className="text-nowrap">
                                Continuous variable
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D\\mathord{\\times}X'} />
                            </td>
                            <td className="text-nowrap">
                                Interaction term
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0'} />
                            </td>
                            <td>
                                <p className="mt-0 p-0 mb-3">
                                    <b>No-interaction:</b><br />
                                    The predicted value of <Katex tex={'Y'} />
                                    when <Katex tex={'D=0'} /> and
                                    <Katex tex={'X=0'} />.
                                </p>
                                <p>
                                    <b>With-interaction:</b><br />
                                    The predicted value of <Katex tex={'Y'} />
                                    when <Katex tex={'D=0'} /> and
                                    <Katex tex={'X=0'} />.
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                Dummy variable coefficient
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                Continuous variable coefficient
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
                                    The difference in the slope of
                                    <Katex tex={'\\,X'} /> between
                                    <Katex tex={'\\,D=1'} /> and
                                    <Katex tex={'\\,D=0'} />.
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
                                Concept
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
                                Slope for <Katex tex={'D=0'} />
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
                                Slope for <Katex tex={'D=1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2 + \\beta_3'} />
                            </td>
                        </tr>
                        <tr>
                            <td>
                                Expected group difference
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1 + \\beta_3X'} />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </>}
        />
    );
};

export const EquationsCoefficientsDxXModal = () => {
    return (
        <GenericModal
            modalId="equationsCoefficientsDxXModal"
            title={<>
                Equations and coefficients:
                {inlineKatex('D\\mathord{\\times}X')}
            </>}
            bodyContent={<>
                <p className="mt-4">
                    A <b>dummy variable</b> {inlineKatex('D')} is a binary
                    variable that takes the value of either 0 or 1 to represent
                    two categories or conditions.<br />
                    A continuous variable {inlineKatex('X')} takes numerical
                    values over a range.
                </p>
                <p>
                    <b>No-interaction equation:</b><br />
                    <Katex tex={
                        'Y_i = \\beta_0 + \\beta_1 D_{i} '
                        + '+ \\beta_2 X_{i} '
                        + '+ u_i'
                    } />
                </p>
                <p>
                    <b>With-interaction equation:</b><br />
                    <Katex tex={
                        'Y_i = \\beta_0 + \\beta_1 D_{i} '
                        + '+ \\beta_2 X_{i} '
                        + '+ \\beta_3(D_{i}\\mathord{\\times}X_{i}) '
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
                                <Katex tex={'D'}/>
                            </td>
                            <td className="text-nowrap">
                                Dummy variable
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'X'}/>
                            </td>
                            <td className="text-nowrap">
                                Continuous variable
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'D\\mathord{\\times}X'} />
                            </td>
                            <td className="text-nowrap">
                                Interaction term
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_0'} />
                            </td>
                            <td>
                                <p className="mt-0 p-0 mb-3">
                                    <b>No-interaction:</b><br />
                                    The predicted value of <Katex tex={'Y'} />
                                    when <Katex tex={'D=0'} /> and
                                    <Katex tex={'X=0'} />.
                                </p>
                                <p>
                                    <b>With-interaction:</b><br />
                                    The predicted value of <Katex tex={'Y'} />
                                    when <Katex tex={'D=0'} /> and
                                    <Katex tex={'X=0'} />.
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                Dummy variable coefficient
                            </td>
                        </tr>
                        <tr>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                Continuous variable coefficient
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
                                    The difference in the slope of
                                    <Katex tex={'\\,X'} /> between
                                    <Katex tex={'\\,D=1'} /> and
                                    <Katex tex={'\\,D=0'} />.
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
                                Concept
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
                                Slope for <Katex tex={'D=0'} />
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
                                Slope for <Katex tex={'D=1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_2 + \\beta_3'} />
                            </td>
                        </tr>
                        <tr>
                            <td>
                                Expected group difference
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1'} />
                            </td>
                            <td className="text-nowrap">
                                <Katex tex={'\\beta_1 + \\beta_3X'} />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </>}
        />
    );
};
