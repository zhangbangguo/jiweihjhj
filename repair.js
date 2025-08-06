// 维修登记页面JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const repairForm = document.getElementById('repairForm');
    
    repairForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const repairData = {
            studentId: document.getElementById('studentId').value,
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            college: document.getElementById('college').value,
            majorClass: document.getElementById('majorClass').value,
            deviceType: document.getElementById('deviceType').value,
            brand: document.getElementById('brand').value,
            problem: document.getElementById('problem').value,
            date: document.getElementById('date').value
        };
        
        // 保存到localStorage
        saveRepairRecord(repairData);
        
        // 显示成功消息
        alert('维修登记成功！');
        
        // 重置表单
        repairForm.reset();
    });
    
    // 设置默认日期为今天
    document.getElementById('date').valueAsDate = new Date();
});

// 保存维修记录到localStorage
function saveRepairRecord(data) {
    // 获取现有记录或初始化空数组
    let records = JSON.parse(localStorage.getItem('repairRecords')) || [];
    
    // 添加新记录
    records.push(data);
    
    // 保存回localStorage
    localStorage.setItem('repairRecords', JSON.stringify(records));
}