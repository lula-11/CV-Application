export const EducationSection = ({ isEditing, data, handleChange }) => {
    if (isEditing) {
        return (
            <div className="card">
                <h2 className="card-header">教育背景</h2>
                <div className="form-section">
                    <div>
                        <label htmlFor="school" className="form-label">学校名称</label>
                        <input type="text" name="school" id="school" value={data.school} onChange={handleChange} placeholder="例如：XX大学" className="form-input" />
                    </div>
                    <div>
                        <label htmlFor="title" className="form-label">专业名称</label>
                        <input type="text" name="title" id="title" value={data.title} onChange={handleChange} placeholder="例如：计算机科学与技术" className="form-input" />
                    </div>
                    <div>
                        <label htmlFor="date" className="form-label">就读时间</label>
                        <input type="text" name="date" id="date" value={data.date} onChange={handleChange} placeholder="例如：2018 - 2022" className="form-input" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <h2 className="card-header">教育背景</h2>
            <div className="display-section">
                <p><strong>学校:</strong> {data.school}</p>
                <p><strong>专业:</strong> {data.title}</p>
                <p><strong>时间:</strong> {data.date}</p>
            </div>
        </div>
    );
};
