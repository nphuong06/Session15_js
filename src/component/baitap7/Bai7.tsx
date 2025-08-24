import React, { Component } from "react";

type ClockState = {
    time: Date;
};

export default class Clock extends Component<object, ClockState> {
    private timerID?: number;

    constructor(props: object) {
        super(props);
        this.state = {
            time: new Date(),
        };
    }

    componentDidMount(): void {
        this.timerID = window.setInterval(() => {
            this.setState({ time: new Date() });
        }, 1000);
    }

    componentWillUnmount(): void {
        if (this.timerID) {
            clearInterval(this.timerID);
        }
    }

    render() {
        const { time } = this.state;
        return (
            <div style={{ fontSize: "20px", fontWeight: "bold" }}>
                Thời gian hiện tại:{" "}
                {time.getHours().toString().padStart(2, "0")} :
                {time.getMinutes().toString().padStart(2, "0")} :
                {time.getSeconds().toString().padStart(2, "0")}
            </div>
        );
    }
}
