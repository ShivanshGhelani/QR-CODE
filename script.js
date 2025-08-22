// QR Code Generator Application with Logo Support and Data Embedding
class QRCodeGenerator {
    constructor() {
        this.qrCodes = this.loadQRCodes();
        this.currentQR = null;
        this.currentLogo = null;
        this.templates = this.initializeTemplates();
        this.initializeEventListeners();
        this.displaySavedQRs();
        this.displayLogoPreview();
    }

    initializeTemplates() {
        return {
            join: {
                url: "https://meet.google.com/your-meeting-id",
                title: "Join Our Meeting",
                description: "Click to join the video conference",
                data: {
                    type: "meeting_invite",
                    platform: "Google Meet",
                    organizer: "Your Organization",
                    timestamp: new Date().toISOString()
                }
            },
            feedback: {
                url: "https://forms.google.com/your-feedback-form",
                title: "Share Your Feedback", 
                description: "Help us improve by sharing your thoughts",
                data: {
                    type: "feedback_form",
                    category: "general",
                    anonymous: true,
                    created: new Date().toISOString()
                }
            },
            contact: {
                url: "BEGIN:VCARD\nVERSION:3.0\nFN:Your Name\nORG:Your Company\nTEL:+1234567890\nEMAIL:your@email.com\nURL:https://yourwebsite.com\nEND:VCARD",
                title: "Contact Information",
                description: "Save contact details to your phone",
                data: {
                    type: "vcard",
                    format: "contact_info"
                }
            },
            wifi: {
                url: "WIFI:T:WPA;S:YourNetworkName;P:YourPassword;H:false;;",
                title: "WiFi Access",
                description: "Connect to WiFi network automatically",
                data: {
                    type: "wifi_credentials",
                    security: "WPA",
                    hidden: false
                }
            },
            event: {
                url: "BEGIN:VEVENT\nSUMMARY:Your Event\nDTSTART:20250901T100000Z\nDTEND:20250901T120000Z\nLOCATION:Event Venue\nDESCRIPTION:Event Description\nEND:VEVENT",
                title: "Event Details",
                description: "Add event to your calendar",
                data: {
                    type: "calendar_event",
                    format: "ical"
                }
            }
        };
    }

    initializeEventListeners() {
        // Generate QR Code
        document.getElementById('generateBtn').addEventListener('click', () => {
            this.generateQRCode();
        });

        // Enter key support
        document.getElementById('linkInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.generateQRCode();
            }
        });

        // Logo upload
        document.getElementById('logoUpload').addEventListener('change', (e) => {
            this.handleLogoUpload(e);
        });

        // Remove logo
        document.getElementById('removeLogo').addEventListener('click', () => {
            this.removeLogo();
        });

        // Download QR Code
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadQRCode();
        });

        // Save QR Code
        document.getElementById('saveBtn').addEventListener('click', () => {
            this.saveQRCode();
        });

        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.filterQRCodes(e.target.value);
        });

        // Color change listeners
        document.getElementById('colorInput').addEventListener('change', () => {
            if (this.currentQR) {
                this.generateQRCode();
            }
        });

        document.getElementById('bgColorInput').addEventListener('change', () => {
            if (this.currentQR) {
                this.generateQRCode();
            }
        });

        document.getElementById('sizeSelect').addEventListener('change', () => {
            if (this.currentQR) {
                this.generateQRCode();
            }
        });

        document.getElementById('errorLevel').addEventListener('change', () => {
            if (this.currentQR) {
                this.generateQRCode();
            }
        });

        document.getElementById('logoSize').addEventListener('change', () => {
            if (this.currentQR && this.currentLogo) {
                this.generateQRCode();
            }
        });
    }

    useTemplate(templateKey) {
        var template = this.templates[templateKey];
        if (!template) return;

        // Set the URL/text
        document.getElementById('linkInput').value = template.url;
        
        // Set embedded data
        if (template.data) {
            document.getElementById('dataEmbed').value = JSON.stringify(template.data, null, 2);
        }

        // Auto-generate QR code
        this.generateQRCode();

        // Show notification
        this.showNotification(template.title + ' template loaded!');
    }

    handleLogoUpload(event) {
        var file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }

        var reader = new FileReader();
        var self = this;
        reader.onload = function(e) {
            var img = new Image();
            img.onload = function() {
                self.currentLogo = {
                    src: e.target.result,
                    width: img.width,
                    height: img.height
                };
                self.displayLogoPreview();
                document.getElementById('removeLogo').style.display = 'inline-block';
                
                // Regenerate QR if one exists
                if (self.currentQR) {
                    self.generateQRCode();
                }
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    displayLogoPreview() {
        var preview = document.getElementById('logoPreview');
        if (this.currentLogo) {
            preview.innerHTML = '<img src="' + this.currentLogo.src + '" alt="Logo Preview">';
            preview.classList.remove('empty');
        } else {
            preview.innerHTML = 'No logo selected';
            preview.classList.add('empty');
        }
    }

    removeLogo() {
        this.currentLogo = null;
        document.getElementById('logoUpload').value = '';
        document.getElementById('removeLogo').style.display = 'none';
        this.displayLogoPreview();
        
        // Regenerate QR if one exists
        if (this.currentQR) {
            this.generateQRCode();
        }
    }

    createDataURL(text, embeddedData) {
        var data = {
            url: text,
            timestamp: new Date().toISOString(),
            embedded: embeddedData || null,
            generator: "QR Code Generator v2.0"
        };
        
        // Create self-contained data - when scanned, this will contain all info
        if (embeddedData) {
            // For complex data, create a data URL that contains everything
            return 'data:application/json;base64,' + btoa(JSON.stringify(data));
        } else {
            // For simple URLs, just return the URL (better compatibility)
            return text;
        }
    }

    async generateQRCode() {
        var linkInput = document.getElementById('linkInput');
        var text = linkInput.value.trim();
        
        if (!text) {
            alert('Please enter a URL or text to generate QR code');
            return;
        }

        // Get embedded data if provided
        var embeddedDataText = document.getElementById('dataEmbed').value.trim();
        var embeddedData = null;
        
        if (embeddedDataText) {
            try {
                embeddedData = JSON.parse(embeddedDataText);
            } catch (e) {
                alert('Invalid JSON format in embedded data. Please check your syntax.');
                return;
            }
        }

        // Create self-contained data URL
        var dataToEmbed = this.createDataURL(text, embeddedData);

        var canvas = document.getElementById('qrCanvas');
        var size = parseInt(document.getElementById('sizeSelect').value);
        var color = document.getElementById('colorInput').value;
        var backgroundColor = document.getElementById('bgColorInput').value;
        var errorLevel = document.getElementById('errorLevel').value;

        try {
            // Generate QR code with embedded data
            await QRCode.toCanvas(canvas, dataToEmbed, {
                width: size,
                height: size,
                color: {
                    dark: color,
                    light: backgroundColor
                },
                errorCorrectionLevel: errorLevel,
                type: 'image/png',
                quality: 0.92,
                margin: 2
            });

            // Add logo if present
            if (this.currentLogo) {
                await this.addLogoToCanvas(canvas);
            }

            // Store current QR data
            this.currentQR = {
                text: text,
                embeddedData: embeddedData,
                dataUrl: dataToEmbed,
                size: size,
                color: color,
                backgroundColor: backgroundColor,
                errorLevel: errorLevel,
                hasLogo: !!this.currentLogo,
                logoData: this.currentLogo ? Object.assign({}, this.currentLogo) : null,
                logoSize: this.currentLogo ? document.getElementById('logoSize').value : null,
                timestamp: new Date().toISOString()
            };

            // Show action buttons
            document.getElementById('downloadBtn').style.display = 'inline-block';
            document.getElementById('saveBtn').style.display = 'inline-block';

        } catch (error) {
            console.error('Error generating QR code:', error);
            alert('Error generating QR code. Please try again.');
        }
    }

    async addLogoToCanvas(canvas) {
        var ctx = canvas.getContext('2d');
        var logoSizePercent = parseInt(document.getElementById('logoSize').value);
        
        var logoSize = (canvas.width * logoSizePercent) / 100;
        var x = (canvas.width - logoSize) / 2;
        var y = (canvas.height - logoSize) / 2;

        // Create logo image
        var logoImg = new Image();
        var self = this;
        
        return new Promise(function(resolve) {
            logoImg.onload = function() {
                // Draw white background for logo with rounded corners
                ctx.fillStyle = 'white';
                ctx.beginPath();
                if (ctx.roundRect) {
                    ctx.roundRect(x - 6, y - 6, logoSize + 12, logoSize + 12, 8);
                } else {
                    // Fallback for older browsers
                    ctx.rect(x - 6, y - 6, logoSize + 12, logoSize + 12);
                }
                ctx.fill();
                
                // Add subtle shadow
                ctx.shadowColor = 'rgba(0,0,0,0.1)';
                ctx.shadowBlur = 4;
                ctx.shadowOffsetX = 2;
                ctx.shadowOffsetY = 2;
                
                // Draw logo
                ctx.drawImage(logoImg, x, y, logoSize, logoSize);
                
                // Reset shadow
                ctx.shadowColor = 'transparent';
                ctx.shadowBlur = 0;
                ctx.shadowOffsetX = 0;
                ctx.shadowOffsetY = 0;
                
                resolve();
            };
            logoImg.src = self.currentLogo.src;
        });
    }

    showNotification(message) {
        // Create and show notification
        var notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = 
            'position: fixed;' +
            'top: 20px;' +
            'right: 20px;' +
            'background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);' +
            'color: white;' +
            'padding: 15px 20px;' +
            'border-radius: 8px;' +
            'box-shadow: 0 5px 15px rgba(0,0,0,0.2);' +
            'z-index: 1000;' +
            'transform: translateX(400px);' +
            'transition: transform 0.3s ease;';
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(function() {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Animate out and remove
        setTimeout(function() {
            notification.style.transform = 'translateX(400px)';
            setTimeout(function() {
                notification.remove();
            }, 300);
        }, 2700);
    }

    downloadQRCode() {
        if (!this.currentQR) return;

        var canvas = document.getElementById('qrCanvas');
        var link = document.createElement('a');
        var filename = this.currentQR.text.substring(0, 30).replace(/[^a-z0-9]/gi, '_');
        link.download = 'qrcode_' + filename + '_' + Date.now() + '.png';
        link.href = canvas.toDataURL();
        link.click();
    }

    saveQRCode() {
        if (!this.currentQR) return;

        // Check if QR code already exists
        var existingIndex = this.qrCodes.findIndex(qr => qr.text === this.currentQR.text);
        
        if (existingIndex !== -1) {
            if (!confirm('A QR code for this text already exists. Do you want to update it?')) {
                return;
            }
            // Update existing QR code
            this.qrCodes[existingIndex] = Object.assign({}, this.currentQR, {
                id: this.qrCodes[existingIndex].id,
                updatedAt: new Date().toISOString()
            });
        } else {
            // Add new QR code
            var newQR = Object.assign({}, this.currentQR, {
                id: this.generateId(),
                createdAt: new Date().toISOString()
            });
            this.qrCodes.unshift(newQR);
        }

        // Generate image data for storage
        var canvas = document.getElementById('qrCanvas');
        var imageData = canvas.toDataURL();
        
        if (existingIndex !== -1) {
            this.qrCodes[existingIndex].imageData = imageData;
        } else {
            this.qrCodes[0].imageData = imageData;
        }

        this.saveQRCodes();
        this.displaySavedQRs();
        
        // Show success message
        var saveBtn = document.getElementById('saveBtn');
        var originalText = saveBtn.textContent;
        saveBtn.textContent = 'Saved!';
        saveBtn.style.background = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
        
        setTimeout(function() {
            saveBtn.textContent = originalText;
            saveBtn.style.background = '';
        }, 2000);
    }

    loadQRCodes() {
        try {
            var stored = localStorage.getItem('qrCodes');
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading QR codes:', error);
            return [];
        }
    }

    saveQRCodes() {
        try {
            localStorage.setItem('qrCodes', JSON.stringify(this.qrCodes));
            // Also save to a downloadable JSON file format
            this.exportToJSON();
        } catch (error) {
            console.error('Error saving QR codes:', error);
            alert('Error saving QR code. Storage might be full.');
        }
    }

    exportToJSON() {
        var dataToExport = {
            version: "2.0",
            exportDate: new Date().toISOString(),
            qrCodes: this.qrCodes.map(function(qr) {
                return Object.assign({}, qr, {
                    imageData: qr.imageData
                });
            }),
            totalCount: this.qrCodes.length,
            features: ["logo_support", "data_embedding", "self_contained"]
        };

        // Create downloadable JSON file
        var blob = new Blob([JSON.stringify(dataToExport, null, 2)], { 
            type: 'application/json' 
        });
        
        // Store the blob URL for potential download
        this.jsonExportUrl = URL.createObjectURL(blob);
    }

    displaySavedQRs() {
        var container = document.getElementById('savedQRs');
        var self = this;
        
        if (this.qrCodes.length === 0) {
            container.innerHTML = '<div class="empty-state">No saved QR codes yet. Generate and save your first QR code!</div>';
            return;
        }

        container.innerHTML = this.qrCodes.map(function(qr) {
            return '<div class="saved-qr-item" data-id="' + qr.id + '">' +
                '<img src="' + qr.imageData + '" alt="QR Code" />' +
                '<div class="qr-info">' +
                    '<div class="qr-text" title="' + self.escapeHtml(qr.text) + '">' + self.truncateText(qr.text, 50) + '</div>' +
                    (qr.embeddedData ? '<div class="qr-embedded-indicator">📊 Contains embedded data</div>' : '') +
                    (qr.hasLogo ? '<div class="qr-logo-indicator">🖼️ Has logo</div>' : '') +
                    '<div class="qr-date">' + self.formatDate(qr.createdAt || qr.timestamp) + '</div>' +
                '</div>' +
                '<div class="qr-actions-small">' +
                    '<button onclick="qrGenerator.downloadSavedQR(\'' + qr.id + '\')">Download</button>' +
                    '<button onclick="qrGenerator.regenerateQR(\'' + qr.id + '\')">Regenerate</button>' +
                    (qr.embeddedData ? '<button onclick="qrGenerator.viewEmbeddedData(\'' + qr.id + '\')">View Data</button>' : '') +
                    '<button class="delete-btn" onclick="qrGenerator.deleteSavedQR(\'' + qr.id + '\')">Delete</button>' +
                '</div>' +
            '</div>';
        }).join('');
    }

    viewEmbeddedData(id) {
        var qr = this.qrCodes.find(function(q) { return q.id === id; });
        if (!qr || !qr.embeddedData) return;

        var modal = document.createElement('div');
        modal.style.cssText = 
            'position: fixed;' +
            'top: 0;' +
            'left: 0;' +
            'right: 0;' +
            'bottom: 0;' +
            'background: rgba(0,0,0,0.7);' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: center;' +
            'z-index: 2000;';

        modal.innerHTML = 
            '<div style="background: white; padding: 30px; border-radius: 15px; max-width: 500px; max-height: 80vh; overflow-y: auto;">' +
                '<h3>Embedded Data</h3>' +
                '<pre style="background: #f5f5f5; padding: 15px; border-radius: 5px; overflow-x: auto;">' + JSON.stringify(qr.embeddedData, null, 2) + '</pre>' +
                '<button onclick="this.parentElement.parentElement.remove()" style="background: #667eea; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-top: 15px;">Close</button>' +
            '</div>';

        document.body.appendChild(modal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    filterQRCodes(searchTerm) {
        var items = document.querySelectorAll('.saved-qr-item');
        var term = searchTerm.toLowerCase();

        items.forEach(function(item) {
            var text = item.querySelector('.qr-text').textContent.toLowerCase();
            item.style.display = text.includes(term) ? 'block' : 'none';
        });
    }

    downloadSavedQR(id) {
        var qr = this.qrCodes.find(function(q) { return q.id === id; });
        if (!qr) return;

        var link = document.createElement('a');
        link.download = 'qrcode_' + qr.text.substring(0, 20).replace(/[^a-z0-9]/gi, '_') + '_' + Date.now() + '.png';
        link.href = qr.imageData;
        link.click();
    }

    regenerateQR(id) {
        var qr = this.qrCodes.find(function(q) { return q.id === id; });
        if (!qr) return;

        // Set form values
        document.getElementById('linkInput').value = qr.text;
        document.getElementById('sizeSelect').value = qr.size || 300;
        document.getElementById('colorInput').value = qr.color || '#000000';
        document.getElementById('bgColorInput').value = qr.backgroundColor || '#ffffff';
        document.getElementById('errorLevel').value = qr.errorLevel || 'M';
        
        if (qr.embeddedData) {
            document.getElementById('dataEmbed').value = JSON.stringify(qr.embeddedData, null, 2);
        } else {
            document.getElementById('dataEmbed').value = '';
        }

        // Handle logo
        if (qr.hasLogo && qr.logoData) {
            this.currentLogo = qr.logoData;
            this.displayLogoPreview();
            document.getElementById('removeLogo').style.display = 'inline-block';
            if (qr.logoSize) {
                document.getElementById('logoSize').value = qr.logoSize;
            }
        } else {
            this.removeLogo();
        }

        // Generate QR code
        this.generateQRCode();

        // Scroll to generator
        document.querySelector('.generator-section').scrollIntoView({ 
            behavior: 'smooth' 
        });
    }

    deleteSavedQR(id) {
        if (!confirm('Are you sure you want to delete this QR code?')) return;

        var self = this;
        this.qrCodes = this.qrCodes.filter(function(qr) { return qr.id !== id; });
        this.saveQRCodes();
        this.displaySavedQRs();
    }

    // Utility methods
    generateId() {
        return 'qr_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    escapeHtml(text) {
        var div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    truncateText(text, length) {
        return text.length > length ? text.substring(0, length) + '...' : text;
    }

    formatDate(dateString) {
        try {
            var date = new Date(dateString);
            return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
        } catch (e) {
            return 'Unknown date';
        }
    }

    // Export all data
    exportAllData() {
        if (this.jsonExportUrl) {
            var link = document.createElement('a');
            link.download = 'qrcode_collection_' + new Date().toISOString().split('T')[0] + '.json';
            link.href = this.jsonExportUrl;
            link.click();
        }
    }

    // Import data
    importData(jsonData) {
        try {
            var data = JSON.parse(jsonData);
            if (data.qrCodes && Array.isArray(data.qrCodes)) {
                var importCount = data.qrCodes.length;
                var self = this;
                
                // Merge with existing data
                data.qrCodes.forEach(function(importedQR) {
                    var exists = self.qrCodes.find(function(qr) { return qr.text === importedQR.text; });
                    if (!exists) {
                        self.qrCodes.push(Object.assign({}, importedQR, {
                            id: self.generateId(),
                            importedAt: new Date().toISOString()
                        }));
                    }
                });

                this.saveQRCodes();
                this.displaySavedQRs();
                alert('Successfully imported ' + importCount + ' QR codes!');
            }
        } catch (error) {
            console.error('Import error:', error);
            alert('Error importing data. Please check the file format.');
        }
    }
}

// Initialize the application
var qrGenerator;

document.addEventListener('DOMContentLoaded', function() {
    qrGenerator = new QRCodeGenerator();
    
    // Add export button functionality
    var exportBtn = document.createElement('button');
    exportBtn.textContent = 'Export Collection';
    exportBtn.style.marginLeft = '10px';
    exportBtn.addEventListener('click', function() { 
        qrGenerator.exportAllData(); 
    });
    
    var searchBar = document.querySelector('.search-bar');
    searchBar.appendChild(exportBtn);
    
    // Add import functionality
    var importBtn = document.createElement('button');
    importBtn.textContent = 'Import Collection';
    importBtn.style.marginLeft = '10px';
    importBtn.addEventListener('click', function() {
        var input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = function(e) {
            var file = e.target.files[0];
            if (file) {
                var reader = new FileReader();
                reader.onload = function(e) { 
                    qrGenerator.importData(e.target.result); 
                };
                reader.readAsText(file);
            }
        };
        input.click();
    });
    
    searchBar.appendChild(importBtn);
});

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/service-worker.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
