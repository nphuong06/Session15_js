import React, { Component } from "react";

type State = {
    email: string;
    submittedData: { email: string } | null;
};

export default class EmailForm extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            email: "",
            submittedData: null,
        };
    }

    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ email: event.target.value });
    };

    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        this.setState({ submittedData: { email: this.state.email } });
    };

    render() {
        const { email, submittedData } = this.state;

        return (
            <div>
                <h2>Form</h2>
                <form onSubmit={this.handleSubmit}>
                    <label>
                        Email
                        <input type="email" value={email} onChange={this.handleChange} />
                    </label>
                    <button type="submit">Submit</button>
                </form>

                {submittedData && (
                    <div>
                        <h3>Kết quả sau khi submit:</h3>
                        <pre>{JSON.stringify(submittedData, null, 2)}</pre>
                    </div>
                )}
            </div>
        );
    }
}
