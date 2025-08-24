import React, { Component } from "react";

type State = {
    birthDate: string;
    submittedDate: string;
};

export default class BirthDateForm extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            birthDate: "",
            submittedDate: "",
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ birthDate: e.target.value });
    };

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        this.setState({ submittedDate: this.state.birthDate });
    };

    render() {
        const { birthDate, submittedDate } = this.state;

        return (
            <div>
                {submittedDate && <p>Ngày sinh: {submittedDate}</p>}
                <form onSubmit={this.handleSubmit}>
                    <label>
                        Ngày sinh:
                        <input
                            type="date"
                            value={birthDate}
                            onChange={this.handleChange}
                        />
                    </label>
                    <button type="submit">Submit</button>
                </form>
            </div>
        );
    }
}
