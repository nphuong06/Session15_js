import React, { Component } from "react";

type CounterState = {
    count: number;
};

export default class Counter extends Component<object, CounterState> {
    private timerID?: number;

    constructor(props: object) {
        super(props);
        this.state = {
            count: 0,
        };
    }

    componentDidMount(): void {
        this.timerID = window.setInterval(() => {
            this.setState((prevState) => ({
                count: prevState.count >= 10 ? 0 : prevState.count + 1,
            }));
        }, 1000);
    }

    componentWillUnmount(): void {
        if (this.timerID) {
            clearInterval(this.timerID);
        }
    }

    render() {
        return (
            <div style={{ fontSize: "22px", fontWeight: "bold", textAlign: "center" }}>
                Giá trị đếm: {this.state.count}
            </div>
        );
    }
}
