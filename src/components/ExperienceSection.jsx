export const ExperienceSection = ({ isEditing, data, handleChange }) => {
    if (isEditing) {
        return (
            <div className="card">
                <h2 className="card-header">工作经历</h2>
                <div className="form-section">
                    <div>
                        <label htmlFor="company" className="form-label">公司名称</label>
                        <input type="text" name="company" id="company" value={data.company} onChange={handleChange} placeholder="例如：科技公司" className="form-input" />
                    </div>
                    <div>
                        <label htmlFor="position" className="form-label">职位名称</label>
                        <input type="text" name="position" id="position" value={data.position} onChange={handleChange} placeholder="例如：软件工程师" className="form-input" />
                    </div>
                    <div>
                        <label htmlFor="responsibilities" className="form-label">主要职责</label>
                        <textarea name="responsibilities" id="responsibilities" value={data.responsibilities} onChange={handleChange} rows="4" placeholder="例如：开发和维护Web应用..." className="form-input"></textarea>
                    </div>
                    <div>
                        <label htmlFor="fromTo" className="form-label">工作时间</label>
                        <input type="text" name="fromTo" id="fromTo" value={data.fromTo} onChange={handleChange} placeholder="例如：2022 - 至今" className="form-input" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <h2 className="card-header">工作经历</h2>
            <div className="display-section">
                <p><strong>公司:</strong> {data.company}</p>
                <p><strong>职位:</strong> {data.position}</p>
                <p><strong>职责:</strong> {data.responsibilities}</p>
                <p><strong>时间:</strong> {data.fromTo}</p>
            </div>
        </div>
    );
};
