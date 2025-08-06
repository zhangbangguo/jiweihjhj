// 记录查询页面JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const recordsBody = document.getElementById('recordsBody');
    const exportBtn = document.getElementById('exportBtn');
    const clearBtn = document.getElementById('clearBtn');
    
    // 初始化页面时加载所有记录
    loadRecords();
    
    // 搜索表单提交
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        loadRecords();
    });
    
    // 导出为Excel
    exportBtn.addEventListener('click', exportToExcel);
    
    // 清除所有记录
    clearBtn.addEventListener('click', clearAllRecords);
});

// 加载记录
function loadRecords() {
    const studentId = document.getElementById('searchStudentId').value;
    const name = document.getElementById('searchName').value;
    const phone = document.getElementById('searchPhone').value;
    const type = document.getElementById('searchType').value;
    
    const recordsBody = document.getElementById('recordsBody');
    recordsBody.innerHTML = '';
    
    // 获取维修记录
    if (type === 'all' || type === 'repair') {
        const repairRecords = JSON.parse(localStorage.getItem('repairRecords')) || [];
        
        repairRecords.forEach(record => {
            if (matchesSearch(record, studentId, name, phone)) {
                addRecordToTable(record, '维修');
            }
        });
    }
    
    // 获取预约记录
    if (type === 'all' || type === 'appointment') {
        const appointmentRecords = JSON.parse(localStorage.getItem('appointmentRecords')) || [];
        
        appointmentRecords.forEach(record => {
            if (matchesSearch(record, studentId, name, phone)) {
                addRecordToTable(record, '预约');
            }
        });
    }
    
    // 如果没有记录，显示提示
    if (recordsBody.innerHTML === '') {
        recordsBody.innerHTML = '<tr><td colspan="8" class="text-center">没有找到匹配的记录</td></tr>';
    }
}

// 检查记录是否匹配搜索条件
function matchesSearch(record, studentId, name, phone) {
    return (!studentId || record.studentId.includes(studentId)) &&
           (!name || record.name.includes(name)) &&
           (!phone || record.phone.includes(phone));
}

// 添加记录到表格
function addRecordToTable(record, type) {
    const recordsBody = document.getElementById('recordsBody');
    const row = document.createElement('tr');
    
    row.innerHTML = `
        <td>${type}</td>
        <td>${record.studentId}</td>
        <td>${record.name}</td>
        <td>${record.phone}</td>
        <td>${record.college}</td>
        <td>${record.majorClass}</td>
        <td>${getDeviceTypeName(record.deviceType)}</td>
        <td>${record.brand}</td>
        <td>${type === '预约' ? record.date + ' ' + record.time : record.date}</td>
        <td>
            <div class="btn-group btn-group-sm" role="group" style="gap: 4px">
                <button class="btn btn-outline-primary edit-btn" style="min-width: 60px" data-type="${type}" data-id="${record.studentId}" data-date="${record.date}">
                    <i class="bi bi-pencil-square"></i> 编辑
                </button>
                <button class="btn btn-outline-danger delete-btn" style="min-width: 60px" data-type="${type}" data-id="${record.studentId}" data-date="${record.date}">
                    <i class="bi bi-trash"></i> 删除
                </button>
            </div>
        </td>
    `;
    
    recordsBody.appendChild(row);
    
    // 添加删除按钮事件
    row.querySelector('.delete-btn').addEventListener('click', function() {
        deleteRecord(this.dataset.type, this.dataset.id, this.dataset.date);
    });
    
    // 添加编辑按钮事件
    row.querySelector('.edit-btn').addEventListener('click', function() {
        editRecord(this.dataset.type, this.dataset.id, this.dataset.date);
    });
}

// 获取设备类型名称
function getDeviceTypeName(type) {
    const types = {
        'laptop': '笔记本电脑',
        'desktop': '台式电脑',
        'tablet': '平板电脑',
        'phone': '手机',
        'other': '其他设备'
    };
    return types[type] || type;
}

// 删除记录
function deleteRecord(type, studentId, date) {
    if (confirm('确定要删除这条记录吗？')) {
        if (type === '维修') {
            let records = JSON.parse(localStorage.getItem('repairRecords')) || [];
            records = records.filter(r => !(r.studentId === studentId && r.date === date));
            localStorage.setItem('repairRecords', JSON.stringify(records));
        } else {
            let records = JSON.parse(localStorage.getItem('appointmentRecords')) || [];
            records = records.filter(r => !(r.studentId === studentId && r.date === date));
            localStorage.setItem('appointmentRecords', JSON.stringify(records));
        }
        
        loadRecords();
    }
}

// 导出为Excel
function exportToExcel() {
    // 获取所有记录
    const repairRecords = JSON.parse(localStorage.getItem('repairRecords')) || [];
    const appointmentRecords = JSON.parse(localStorage.getItem('appointmentRecords')) || [];
    
    if (repairRecords.length === 0 && appointmentRecords.length === 0) {
        alert('没有记录可导出');
        return;
    }
    
    // 准备数据
    const data = [];
    
    // 添加维修记录
    repairRecords.forEach(record => {
        data.push({
            '记录类型': '维修',
            '学号': record.studentId,
            '姓名': record.name,
            '联系电话': record.phone,
            '学院': record.college || '未填写',
            '专业班级': record.majorClass || '未填写',
            '设备类型': getDeviceTypeName(record.deviceType),
            '品牌型号': record.brand,
            '故障描述': record.problem,
            '日期': record.date
        });
    });
    
    // 添加预约记录
    appointmentRecords.forEach(record => {
        data.push({
            '记录类型': '预约',
            '学号': record.studentId,
            '姓名': record.name,
            '联系电话': record.phone,
            '学院': record.college || '未填写',
            '专业班级': record.majorClass || '未填写',
            '设备类型': getDeviceTypeName(record.deviceType),
            '品牌型号': record.brand,
            '故障描述': record.problem,
            '日期': record.date + ' ' + record.time
        });
    });
    
    // 创建工作簿
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(data);
    
    // 添加工作表到工作簿
    XLSX.utils.book_append_sheet(wb, ws, '维修预约记录');
    
    // 导出Excel文件
    XLSX.writeFile(wb, '计算机维护服务队记录.xlsx');
}

// 清除所有记录
function clearAllRecords() {
    if (confirm('确定要清除所有记录吗？此操作不可恢复！')) {
        localStorage.removeItem('repairRecords');
        localStorage.removeItem('appointmentRecords');
        loadRecords();
    }
}