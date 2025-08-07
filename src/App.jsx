import { useState } from 'react'
import './styles/style.css'
import { GeneralInfo } from './components/GeneralInfo';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';

function App() {
    // A single state for the entire editing mode
    const [isEditing, setIsEditing] = useState(true);

    // A single state object for all CV data
    const [cvData, setCvData] = useState({
        general: {
            name: '张三',
            email: 'zhangsan@example.com',
            phone: '123-456-7890'
        },
        education: {
            school: 'XX大学',
            title: '计算机科学硕士',
            date: '2022 - 2024'
        },
        experience: {
            company: '创新科技',
            position: '高级开发工程师',
            responsibilities: '领导一个5人开发团队，使用React和Node.js创建了一个新的面向客户的门户网站。',
            fromTo: '2020 - 至今'
        }
    });

    // A specific handler for the general info section
    const handleGeneralChange = (e) => {
        const { name, value } = e.target;
        setCvData(prevData => ({
          // 展开运算符（...）允许将数组、对象或字符串的元素“展开”成单个元素，或者将它们复制到一个新的数组或对象中。
            ...prevData,
            general: { ...prevData.general, [name]: value }
        }));
    };

    // A specific handler for the education section
    const handleEducationChange = (e) => {
        const { name, value } = e.target;
        setCvData(prevData => ({
            ...prevData,
            education: { ...prevData.education, [name]: value }
        }));
    };

    // A specific handler for the experience section
    const handleExperienceChange = (e) => {
        const { name, value } = e.target;
        setCvData(prevData => ({
            ...prevData,
            experience: { ...prevData.experience, [name]: value }
        }));
    };

    const handleSubmit = (e) => {
  // 在 React 或其他单页应用（SPA）中，通常希望通过 JavaScript 控制表单的行为（例如更新状态、发送 AJAX 请求等），而不是让浏览器执行默认的表单提交行为。e.preventDefault() 的作用是：
  // 阻止页面刷新/跳转：确保点击提交按钮后，页面不会重新加载或跳转。
  // 自定义逻辑：允许你完全控制提交按钮的行为，例如在你的代码中将 isEditing 状态设置为 false
        e.preventDefault();
        setIsEditing(false);
    };

    const handleEdit = (e) => {
        e.preventDefault();
        setIsEditing(true);
    };

    return (
        <>
            <div className="container">
                <header className="app-header">
                    <h1 className="app-title">简历生成器</h1>
                </header>
                
                <form >
                    <GeneralInfo isEditing={isEditing} data={cvData.general} handleChange={handleGeneralChange} />
                    <EducationSection isEditing={isEditing} data={cvData.education} handleChange={handleEducationChange} />
                    <ExperienceSection isEditing={isEditing} data={cvData.experience} handleChange={handleExperienceChange} />

                    {isEditing ? (
                        <button type="submit" onClick={handleSubmit} className="btn btn-submit">提交简历</button>
                    ) : (
                        <button type="button" onClick={handleEdit} className="btn btn-edit">编辑简历</button>
                    )}
                </form>


            </div>
        </>
    );
}

export default App
