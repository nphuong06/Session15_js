import React, { Component } from 'react';

type State = {
    progress: number;
    submitted: boolean;
};

export default class ProgressForm extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            progress: 0,
            submitted: false,
        };
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        this.setState({ submitted: true });
    };

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ progress: parseInt(e.target.value) });
    };

    render() {
        return (
            <div>
                <form action="" onSubmit={this.handleSubmit}>
                    <h3>Tiến độ hoàn thành: %</h3>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={this.state.progress}
                        onChange={this.handleChange}
                    />
                    <br />
                    <button type="submit">Submit</button>
                </form>
                {this.state.submitted && (
                    <div>
                        <h3>Tiến độ hoàn thành: {this.state.progress}%</h3>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={this.state.progress}
                            readOnly
                        />
                        <br />
                        <button type="submit" disabled>Submit</button>
                    </div>
                )}
            </div>
        );
    }
}