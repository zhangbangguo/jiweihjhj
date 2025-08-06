// 预约登记页面JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const appointmentForm = document.getElementById('appointmentForm');
    const repairTypeOnsite = document.getElementById('repairTypeOnsite');
    const repairTypeDoor = document.getElementById('repairTypeDoor');
    const dormNumberContainer = document.getElementById('dormNumberContainer');
    
    // 监听维修方式选择变化
    repairTypeDoor.addEventListener('change', function() {
        dormNumberContainer.style.display = this.checked ? 'block' : 'none';
    });
    
    repairTypeOnsite.addEventListener('change', function() {
        dormNumberContainer.style.display = 'none';
    });
    
    appointmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const appointmentData = {
            studentId: document.getElementById('appointmentStudentId').value,
            name: document.getElementById('appointmentName').value,
            phone: document.getElementById('appointmentPhone').value,
            college: document.getElementById('appointmentCollege').value,
            majorClass: document.getElementById('appointmentMajorClass').value,
            deviceType: document.getElementById('appointmentDeviceType').value,
            brand: document.getElementById('appointmentBrand').value,
            problem: document.getElementById('appointmentProblem').value,
            date: document.getElementById('appointmentDate').value,
            time: document.getElementById('appointmentTime').value,
            repairType: document.querySelector('input[name="repairType"]:checked').value,
            dormNumber: document.getElementById('dormNumber') ? document.getElementById('dormNumber').value : ''
        };
        
        // 保存到localStorage
        saveAppointmentRecord(appointmentData);
        
        // 显示成功消息
        alert('预约登记成功！');
        
        // 重置表单
        appointmentForm.reset();
    });
    
    // 设置默认日期为今天
    document.getElementById('appointmentDate').valueAsDate = new Date();
});

// 保存预约记录到localStorage
function saveAppointmentRecord(data) {
    // 获取现有记录或初始化空数组
    let records = JSON.parse(localStorage.getItem('appointmentRecords')) || [];
    
    // 添加新记录
    records.push(data);
    
    // 保存回localStorage
    localStorage.setItem('appointmentRecords', JSON.stringify(records));
}