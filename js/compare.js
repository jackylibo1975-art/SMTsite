// 产品对比功能实现
document.addEventListener('DOMContentLoaded', function() {
    // 模拟产品数据
    const productData = {
        '1': {
            id: '1',
            name: '高速贴片机',
            model: 'SM-8800',
            category: 'pick-and-place',
            speed: '50,000 CPH',
            accuracy: '0.03mm',
            placementRange: '0201 - 5050mm',
            feederCount: '128',
            power: '3.5 kW',
            weight: '1,800 kg',
            dimensions: '280013001600 mm'
        },
        '2': {
            id: '2',
            name: '中速贴片机',
            model: 'SM-6600',
            category: 'pick-and-place',
            speed: '35,000 CPH',
            accuracy: '0.04mm',
            placementRange: '0402 - 4040mm',
            feederCount: '96',
            power: '2.8 kW',
            weight: '1,500 kg',
            dimensions: '250012001500 mm'
        },
        '3': {
            id: '3',
            name: '高精度贴片机',
            model: 'SM-9900',
            category: 'pick-and-place',
            speed: '45,000 CPH',
            accuracy: '0.02mm',
            placementRange: '0201 - 6060mm',
            feederCount: '128',
            power: '4.0 kW',
            weight: '2,000 kg',
            dimensions: '300014001700 mm'
        },
        '4': {
            id: '4',
            name: '回流焊炉',
            model: 'RS-1000',
            category: 'soldering',
            speed: '0.5 - 3.0 m/min',
            accuracy: '1C',
            heatingZones: '10',
            coolingZones: '4',
            conveyorWidth: '300 mm',
            power: '25 kW',
            weight: '2,500 kg',
            dimensions: '450012001800 mm'
        },
        '5': {
            id: '5',
            name: '波峰焊炉',
            model: 'WS-800',
            category: 'soldering',
            speed: '0.5 - 2.5 m/min',
            accuracy: '1C',
            heatingZones: '6',
            waveHeight: '0 - 15 mm',
            conveyorWidth: '300 mm',
            power: '20 kW',
            weight: '2,200 kg',
            dimensions: '380013001700 mm'
        },
        '6': {
            id: '6',
            name: 'AOI检测设备',
            model: 'AOI-5000',
            category: 'inspection',
            speed: '30 cm/sec',
            resolution: '10 μm',
            fieldOfView: '5050 mm',
            lighting: 'Multi-color LED',
            power: '1.5 kW',
            weight: '800 kg',
            dimensions: '180012001500 mm'
        },
        '7': {
            id: '7',
            name: '锡膏印刷机',
            model: 'SP-3000',
            category: 'handling',
            speed: '12 sec/PCB',
            accuracy: '0.01mm',
            boardSize: '5050 - 450450 mm',
            stencilSize: '457508 mm',
            power: '2.0 kW',
            weight: '1,200 kg',
            dimensions: '200013001500 mm'
        },
        '8': {
            id: '8',
            name: 'PCB上板机',
            model: 'LD-2000',
            category: 'handling',
            speed: '60 PCB/min',
            boardSize: '5050 - 450450 mm',
            stackCapacity: '150',
            power: '0.8 kW',
            weight: '500 kg',
            dimensions: '12008001400 mm'
        }
    };

    // 获取URL参数中的产品ID
    function getProductIdsFromUrl() {
        const urlParams = new URLSearchParams(window.location.search);
        const ids = urlParams.get('ids');
        return ids ? ids.split(',') : [];
    }

    // 获取localStorage中的产品ID
    function getProductIdsFromLocalStorage() {
        const compareProducts = localStorage.getItem('compareProducts');
        return compareProducts ? JSON.parse(compareProducts) : [];
    }

    // 获取需要对比的产品ID
    function getProductIdsToCompare() {
        let productIds = getProductIdsFromUrl();
        if (productIds.length === 0) {
            productIds = getProductIdsFromLocalStorage();
        }
        return productIds;
    }

    // 获取产品数据
    function getProductsToCompare() {
        const productIds = getProductIdsToCompare();
        return productIds.map(id => productData[id]).filter(Boolean);
    }

    // 生成对比表格
    function generateComparisonTable() {
        const products = getProductsToCompare();
        const tableBody = document.getElementById('compareTableBody');
        const tableHead = document.querySelector('.compare-table thead tr');
        const noProductsDiv = document.getElementById('noProducts');

        // 如果没有产品，显示提示信息
        if (products.length === 0) {
            tableHead.innerHTML = '<th>参数</th>';
            tableBody.innerHTML = '';
            noProductsDiv.style.display = 'block';
            return;
        }

        // 隐藏提示信息
        noProductsDiv.style.display = 'none';

        // 生成表头（产品名称）
        let headerHtml = '<th>参数</th>';
        products.forEach(product => {
            headerHtml += '<th class="product-header">' +
                '<div class="product-info">' +
                    '<h3>' + product.name + '</h3>' +
                    '<p>' + product.model + '</p>' +
                    '<button class="remove-product" data-id="' + product.id + '">' +
                        '<i class="fas fa-times"></i>' +
                    '</button>' +
                '</div>' +
            '</th>';
        });
        tableHead.innerHTML = headerHtml;

        // 生成表格内容
        const parameters = [
            { key: 'speed', label: '贴装速度' },
            { key: 'accuracy', label: '贴装精度' },
            { key: 'placementRange', label: '贴装范围' },
            { key: 'feederCount', label: '飞达数量' },
            { key: 'power', label: '功率' },
            { key: 'weight', label: '重量' },
            { key: 'dimensions', label: '尺寸' }
        ];

        let bodyHtml = '';
        parameters.forEach(param => {
            let rowHtml = '<tr>' +
                '<td class="param-label">' + param.label + '</td>';
            products.forEach(product => {
                const value = product[param.key] || 'N/A';
                rowHtml += '<td class="param-value">' + value + '</td>';
            });
            rowHtml += '</tr>';
            bodyHtml += rowHtml;
        });

        tableBody.innerHTML = bodyHtml;

        // 添加移除产品的事件监听
        addRemoveProductListeners();
    }

    // 添加移除产品的事件监听
    function addRemoveProductListeners() {
        const removeButtons = document.querySelectorAll('.remove-product');
        removeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const productId = this.getAttribute('data-id');
                removeProductFromComparison(productId);
            });
        });
    }

    // 从对比中移除产品
    function removeProductFromComparison(productId) {
        let productIds = getProductIdsToCompare();
        productIds = productIds.filter(id => id !== productId);
        
        // 更新localStorage
        localStorage.setItem('compareProducts', JSON.stringify(productIds));
        
        // 更新URL参数
        if (productIds.length > 0) {
            window.location.href = 'compare.html?ids=' + productIds.join(',');
        } else {
            window.location.href = 'compare.html';
        }
    }

    // 清空所有对比产品
    function clearAllProducts() {
        localStorage.removeItem('compareProducts');
        window.location.href = 'compare.html';
    }

    // 清空所有按钮事件监听
    const clearAllBtn = document.getElementById('clearAllCompare');
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', clearAllProducts);
    }

    // 初始化对比表格
    generateComparisonTable();
});
