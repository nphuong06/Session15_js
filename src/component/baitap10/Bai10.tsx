import React, { Component } from "react";

type Student = {
    id: string;
    name: string;
    dob: string;
    email: string;
    status: boolean; 
};

type State = {
    students: Student[];
    showForm: boolean;
    showConfirm: boolean;
    confirmAction: "delete" | "block" | null;
    selectedStudent: Student | null;
    newStudent: Student;
};

export default class StudentManager extends Component<object, State> {
    constructor(props: object) {
        super(props);
        this.state = {
            students: [],
            showForm: false,
            showConfirm: false,
            confirmAction: null,
            selectedStudent: null,
            newStudent: {
                id: "",
                name: "",
                dob: "",
                email: "",
                status: true,
            },
        };
    }

    componentDidMount(): void {
        const data = localStorage.getItem("students");
        if (data) {
            this.setState({ students: JSON.parse(data) });
        }
    }

    saveToStorage(students: Student[]) {
        localStorage.setItem("students", JSON.stringify(students));
    }

    handleShowForm = () => {
        this.setState({
            showForm: true,
            newStudent: { id: "", name: "", dob: "", email: "", status: true },
        });
    };

    handleCloseForm = () => {
        this.setState({ showForm: false });
    };

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        this.setState((prev) => ({
            newStudent: { ...prev.newStudent, [name]: value },
        }));
    };

    handleAdd = () => {
        const { students, newStudent } = this.state;

        if (!newStudent.id || !newStudent.name || !newStudent.email) {
            alert("Mã, tên, email không được để trống!");
            return;
        }

        if (students.some((s) => s.id === newStudent.id)) {
            alert("Mã sinh viên đã tồn tại!");
            return;
        }
        if (students.some((s) => s.email === newStudent.email)) {
            alert("Email đã tồn tại!");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(newStudent.email)) {
            alert("Email không đúng định dạng!");
            return;
        }

        const updated = [...students, newStudent];
        this.setState({ students: updated, showForm: false });
        this.saveToStorage(updated);
        alert("Thêm sinh viên thành công!");
    };

    handleConfirm = (student: Student, action: "delete" | "block") => {
        this.setState({
            selectedStudent: student,
            confirmAction: action,
            showConfirm: true,
        });
    };

    handleCancelConfirm = () => {
        this.setState({ showConfirm: false, confirmAction: null });
    };

    handleDoAction = () => {
        const { confirmAction, selectedStudent, students } = this.state;
        if (!selectedStudent) return;

        let updated: Student[] = [];
        if (confirmAction === "delete") {
            updated = students.filter((s) => s.id !== selectedStudent.id);
        } else if (confirmAction === "block") {
            updated = students.map((s) =>
                s.id === selectedStudent.id ? { ...s, status: !s.status } : s
            );
        }

        this.setState({ students: updated, showConfirm: false, confirmAction: null });
        this.saveToStorage(updated);
    };

    render() {
        const { students, showForm, newStudent, showConfirm, confirmAction } =
            this.state;

        return (
            <div style={{ padding: "20px" }}>
                <h2>Quản lý sinh viên</h2>
                <button onClick={this.handleShowForm}>Thêm mới sinh viên</button>

                {showForm && (
                    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
                        <h3>Thêm mới sinh viên</h3>
                        <input
                            type="text"
                            name="id"
                            placeholder="Mã sinh viên"
                            value={newStudent.id}
                            onChange={this.handleChange}
                        />
                        <br />
                        <input
                            type="text"
                            name="name"
                            placeholder="Tên sinh viên"
                            value={newStudent.name}
                            onChange={this.handleChange}
                        />
                        <br />
                        <input
                            type="date"
                            name="dob"
                            value={newStudent.dob}
                            onChange={this.handleChange}
                        />
                        <br />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={newStudent.email}
                            onChange={this.handleChange}
                        />
                        <br />
                        <button onClick={this.handleAdd}>Thêm</button>
                        <button onClick={this.handleCloseForm}>Hủy</button>
                    </div>
                )}

                <table border={1} cellPadding={5} style={{ marginTop: "20px" }}>
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Mã sinh viên</th>
                            <th>Tên sinh viên</th>
                            <th>Ngày sinh</th>
                            <th>Email</th>
                            <th>Trạng thái</th>
                            <th>Chức năng</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((s, idx) => (
                            <tr key={s.id}>
                                <td>{idx + 1}</td>
                                <td>{s.id}</td>
                                <td>{s.name}</td>
                                <td>
                                    {s.dob
                                        ? new Date(s.dob).toLocaleDateString("vi-VN")
                                        : ""}
                                </td>
                                <td>{s.email}</td>
                                <td>
                                    {s.status ? (
                                        <span style={{ color: "green" }}>Đang hoạt động</span>
                                    ) : (
                                        <span style={{ color: "red" }}>Ngừng hoạt động</span>
                                    )}
                                </td>
                                <td>
                                    <button onClick={() => this.handleConfirm(s, "block")}>
                                        {s.status ? "Chặn" : "Mở chặn"}
                                    </button>
                                    <button onClick={() => this.handleConfirm(s, "delete")}>
                                        Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {showConfirm && (
                    <div
                        style={{
                            position: "fixed",
                            top: "0",
                            left: "0",
                            right: "0",
                            bottom: "0",
                            background: "rgba(0,0,0,0.3)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <div style={{ background: "#fff", padding: "20px", borderRadius: "5px" }}>
                            <h3>Xác nhận</h3>
                            <p>
                                Bạn có chắc chắn muốn{" "}
                                {confirmAction === "delete" ? "xóa" : "chặn/mở chặn"} sinh viên này
                                không?
                            </p>
                            <button onClick={this.handleCancelConfirm}>Hủy</button>
                            <button onClick={this.handleDoAction}>
                                {confirmAction === "delete" ? "Xóa" : "Chặn/Mở chặn"}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}
