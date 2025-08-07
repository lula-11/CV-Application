export const GeneralInfo = ({ isEditing, data, handleChange }) => {
    if (isEditing) {
        return (
            <div className="card">
                <h2 className="card-header">基本信息</h2>
                <div className="form-section">
                    <div>
                        <label htmlFor="name" className="form-label">全名</label>
                        <input type="text" name="name" id="name" value={data.name} onChange={handleChange} placeholder="例如：张三" className="form-input" />
                    </div>
                    <div>
                        <label htmlFor="email" className="form-label">电子邮箱</label>
                        <input type="email" name="email" id="email" value={data.email} onChange={handleChange} placeholder="例如：zhangsan@example.com" className="form-input" />
                    </div>
                    <div>
                        <label htmlFor="phone" className="form-label">电话号码</label>
                        <input type="tel" name="phone" id="phone" value={data.phone} onChange={handleChange} placeholder="例如：123-456-7890" className="form-input" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <h2 className="card-header">基本信息</h2>
            <div className="display-section">
                <p><strong>姓名:</strong> {data.name}</p>
                <p><strong>邮箱:</strong> {data.email}</p>
                <p><strong>电话:</strong> {data.phone}</p>
            </div>
        </div>
    );
};

