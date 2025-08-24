import React, { Component } from "react";

type State = {
    color: string;
    submittedColor: string;
};

export default class ColorForm extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            color: "#000000",       
            submittedColor: "",     
        };
    }

    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ color: event.target.value });
    };

    handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        this.setState({ submittedColor: this.state.color });
    };

    render() {
        return (
            <div>
                <h2>Color: {this.state.submittedColor || ""}</h2>
                <form onSubmit={this.handleSubmit}>
                    <label>
                        Màu sắc
                        <input
                            type="color"
                            value={this.state.color}
                            onChange={this.handleChange}
                        />
                    </label>
                    <button type="submit">Submit</button>
                </form>
            </div>
        );
    }
}
